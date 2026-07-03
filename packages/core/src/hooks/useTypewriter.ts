import { useState, useEffect, useRef } from "react";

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
  revealed: string;
  done: boolean;
  typing: boolean;
  skip: () => void;
  restart: () => void;
}

/** Resolve a speed to its per-character timing. "instant" reveals a whole segment at once. */
const resolveTiming = (
  s: TypewriterSpeed
): { charDelay: number; instant: boolean } => {
  const cps = typeof s === "number" ? s : SPEED_PRESETS[s];
  return cps === Infinity
    ? { charDelay: 0, instant: true }
    : { charDelay: 1000 / cps, instant: false };
};

interface SegmentOptions {
  /** inclusive UTF-16 offset into `total` where the segment starts */
  startIdx: number;
  /** exclusive UTF-16 offset into `total` where the segment ends */
  endIdx: number;
  /** ms gap between characters within the segment */
  charDelay: number;
  /** ms pause before the segment's first character */
  delay: number;
  /** when true, the whole segment is revealed in a single step */
  instant: boolean;
}

interface NormedContent {
  total: string;
  options: ReadonlyArray<SegmentOptions>;
}

const normContent = (
  s: TypewriterContent,
  speed?: TypewriterSpeed
): NormedContent => {
  if (!s?.length) return { total: "", options: [] };

  if (typeof s === "string") {
    return {
      total: s,
      options: [
        {
          startIdx: 0,
          endIdx: s.length,
          delay: 0,
          ...resolveTiming(speed ?? "default"),
        },
      ],
    };
  }

  let total = "";
  const options: SegmentOptions[] = [];
  for (const seg of s) {
    const text = typeof seg === "string" ? seg : seg.text;
    const segSpeed = typeof seg === "string" ? speed : (seg.speed ?? speed);
    const delay = typeof seg === "string" ? 0 : (seg.delay ?? 0);
    const startIdx = total.length;
    total += text;
    options.push({
      startIdx,
      endIdx: total.length,
      delay,
      ...resolveTiming(segSpeed ?? "default"),
    });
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
  // Fully-instant content (every segment "instant", no leading delays) has nothing to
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

    // Reveal from `pos` (in segment `optIdx`), then schedule the next step.
    // `pos` and `optIdx` are threaded through the closure, so no mutable cursors are needed.
    const reveal = (pos: number, optIdx: number) => {
      const cur = options[optIdx];
      // Instant segments paint in one step; otherwise advance a full code point so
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

      // Move to the segment that `next` falls into (segments tile `total` contiguously).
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

    // Kick off from the first character, honouring the first segment's leading delay.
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

  return {
    revealed,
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
