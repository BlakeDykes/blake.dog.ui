import { splitNewLines } from "@/utils/string";
import { useState, useEffect, useMemo, useRef } from "react";

// used along with SPEED_PRESETS to define characters per second
export type TypewriterSpeed =
  | number
  | "default"
  | "slow"
  | "normal"
  | "fast"
  | "instant";

// characters per second
const SPEED_PRESETS = {
  default: 30, // TODO(config): make this configurable
  slow: 15,
  normal: 30,
  fast: 60,
  instant: Infinity,
} as const;

const PUNCTUATION = /[.!?,;]/;

export interface TypewriterSegment {
  text: string;
  speed?: TypewriterSpeed;
  /** ms to pause before this segment begins */
  delay?: number;
}

export type TypewriterContent =
  | string
  | ReadonlyArray<string | TypewriterSegment>;

export interface UseTypewriterOptions {
  content: TypewriterContent;
  speed?: TypewriterSpeed;
  autoStart?: boolean;
  punctuationDelay?: number | false;
  onComplete?: () => void;
}

export interface TypewriterController {
  /** Revealed text so far, flattened (newlines stripped). */
  revealed: string;
  /** Revealed text split into visual lines — render these joined by `<br />`. */
  lines: string[];
  done: boolean;
  typing: boolean;
  skip: () => void;
  restart: () => void;
}

/** Resolve a speed to its per-character timing. "instant" reveals a whole segment at once. */
const resolveTiming = (
  s?: TypewriterSpeed
): { charDelay: number; instant: boolean } => {
  const cps = typeof s === "number" ? s : SPEED_PRESETS[s ?? "default"];
  return cps === Infinity
    ? { charDelay: 0, instant: true }
    : { charDelay: 1000 / cps, instant: false };
};

interface SegmentOptions {
  /** inclusive UTF-16 offset into `total` where the line starts */
  startIdx: number;
  /** exclusive UTF-16 offset into `total` where the line ends */
  endIdx: number;
  /** ms gap between characters within the line */
  charDelay: number;
  /** ms pause before the line's first character */
  delay: number;
  /** when true, the whole line is revealed in a single step */
  instant: boolean;
  /** when true, this line begins on a new visual line (a break precedes it) */
  newLine: boolean;
}

interface NormedContent {
  total: string;
  options: ReadonlyArray<SegmentOptions>;
}

const buildOptions = ({
  text,
  startIdx,
  speed,
  delay,
  newLine,
}: {
  text: string;
  startIdx: number;
  speed?: TypewriterSpeed;
  delay: number;
  newLine: boolean;
}): SegmentOptions => ({
  startIdx,
  endIdx: startIdx + text.length,
  delay,
  newLine,
  ...resolveTiming(speed),
});

/**
 * Flatten content into a single `total` string (newlines stripped) plus one
 * `options` entry per visual line. Each `\n` run splits a segment into separate
 * lines; the break is carried as `newLine` on the following line rather than as a
 * character in `total`, so the reveal engine indexes only visible characters and
 * rendering inserts a real `<br />`. A segment's `speed`/`delay` apply to every
 * line it produces (the leading `delay` fires once, before its first line).
 */
const normContent = (
  s: TypewriterContent,
  speed?: TypewriterSpeed
): NormedContent => {
  if (!s?.length) return { total: "", options: [] };

  const segments = typeof s === "string" ? [s] : s;
  let total = "";
  const options: SegmentOptions[] = [];

  for (const seg of segments) {
    const text = typeof seg === "string" ? seg : seg.text;
    const segSpeed = typeof seg === "string" ? speed : (seg.speed ?? speed);
    const segDelay = typeof seg === "string" ? 0 : (seg.delay ?? 0);

    const lines = splitNewLines(text);
    let firstLine = true;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // Empty runs come from a leading/trailing `\n`; the break they imply is
      // carried by `newLine` on the next real line, so skip the empty option.
      if (line === "") continue;
      options.push(
        buildOptions({
          text: line,
          startIdx: total.length,
          speed: segSpeed,
          delay: firstLine ? segDelay : 0,
          newLine: i > 0,
        })
      );
      total += line;
      firstLine = false;
    }
  }

  return { total, options };
};

export const useTypewriter = ({
  content,
  speed,
  autoStart = true,
  punctuationDelay = 150,
  onComplete,
}: UseTypewriterOptions): TypewriterController => {
  const [{ total, options }] = useState(() => normContent(content, speed));
  // Fully-instant content (every line "instant", no leading delays) has nothing to
  // animate — seed it fully revealed so it paints in the first frame with no empty flash.
  const allInstant =
    options.length > 0 && options.every((o) => o.instant && o.delay === 0);
  const [revealed, setRevealed] = useState(() =>
    autoStart && allInstant ? total : ""
  );
  const [typing, setTyping] = useState(false);

  const timerRef = useRef<number>(0);
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (total.length === 0) return;

    // Reveal from `pos` (in line `optIdx`), then schedule the next step.
    // `pos` and `optIdx` are threaded through the closure, so no mutable cursors are needed.
    const reveal = (pos: number, optIdx: number) => {
      const cur = options[optIdx];
      // Instant lines paint in one step; otherwise advance a full code point so
      // surrogate pairs are never split mid-reveal.
      const next = cur.instant
        ? cur.endIdx
        : pos + ((total.codePointAt(pos) ?? 0) > 0xffff ? 2 : 1);

      setRevealed(total.slice(0, next));

      if (next >= total.length) {
        setTyping(false);
        onComplete?.();
        return;
      }

      // Move to the line that `next` falls into (lines tile `total` contiguously).
      let nextOpt = optIdx;
      while (nextOpt < options.length - 1 && next >= options[nextOpt].endIdx)
        nextOpt++;
      const opt = options[nextOpt];

      const segStartDelay = next === opt.startIdx ? opt.delay : 0;
      const punctDelay =
        !cur.instant &&
        punctuationDelay !== false &&
        PUNCTUATION.test(total.slice(pos, next))
          ? punctuationDelay
          : 0;

      timerRef.current = window.setTimeout(
        () => reveal(next, nextOpt),
        opt.charDelay + segStartDelay + punctDelay
      );
    };

    // Kick off from the first character, honouring the first line's leading delay.
    const start = () => {
      timerRef.current = window.setTimeout(
        () => reveal(0, 0),
        options[0].delay
      );
    };
    startRef.current = start;

    if (autoStart && allInstant) {
      onComplete?.(); // already fully revealed via the seeded initial state
    } else if (autoStart) {
      setTyping(true);
      start();
    }

    return () => window.clearTimeout(timerRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Project the revealed prefix onto its visual lines: walk the lines that have
  // started revealing, slicing each to what's currently shown, and break onto a
  // new entry wherever a line is flagged `newLine`.
  const lines = useMemo(() => {
    const out: string[] = [];
    for (const opt of options) {
      if (opt.startIdx >= revealed.length) break;
      const slice = total.slice(
        opt.startIdx,
        Math.min(opt.endIdx, revealed.length)
      );
      if (out.length === 0 || opt.newLine) out.push(slice);
      else out[out.length - 1] += slice;
    }
    return out;
  }, [revealed, total, options]);

  return {
    revealed,
    lines,
    done: revealed.length === total.length,
    typing,
    skip: () => {
      window.clearTimeout(timerRef.current);
      setRevealed(total);
      setTyping(false);
      onComplete?.();
    },
    restart: () => {
      window.clearTimeout(timerRef.current);
      setRevealed("");
      if (total.length > 0) {
        setTyping(true);
        startRef.current();
      }
    },
  };
};
