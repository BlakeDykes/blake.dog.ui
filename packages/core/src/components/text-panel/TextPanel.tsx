import type { CSSProperties, ElementType, Ref } from "react";
import { Fragment, useImperativeHandle } from "react";
import { Panel, type PanelProps, type PanelSurface } from "@/components/panel";
import { Text, type TextProps } from "@/components/text";
import {
  useTypewriter,
  type TypewriterContent,
  type TypewriterSpeed,
} from "@/hooks";
import { resolveSlot } from "@/utils/slots";
import { ScrollArea } from "@base-ui/react";
import { cx } from "@/utils/cx";
import coreStyles from "./TextPanel.module.scss";

/** Imperative controls exposed via `controllerRef`. */
export interface TextPanelHandle {
  /** Reveal the full content immediately. */
  skip: () => void;
  /** Clear and replay the reveal from the start. */
  restart: () => void;
}

export interface TextPanelSlots {
  /** Component rendered for the surface. Defaults to `Panel`. */
  panel?: ElementType;
  /** Component rendered for the revealed copy. Defaults to `Text`. */
  text?: ElementType;
}

export interface TextPanelSlotProps {
  /** Props forwarded to the surface slot (default `Panel`). */
  panel?: PanelProps;
  /** Props forwarded to the copy slot (default `Text`). */
  text?: TextProps;
}

export interface TextPanelProps {
  /** String, array of strings, or `TypewriterSegment`s to reveal. */
  content: TypewriterContent;
  /** Reveal speed preset or characters-per-second. */
  speed?: TypewriterSpeed;
  /**
   * Reveal the full content immediately with no animation. Overrides `speed`
   * (wired to the hook's `"instant"` speed). Defaults to `false`.
   */
  instant?: boolean;
  /** Begin revealing on mount. Defaults to `true`. */
  autoStart?: boolean;
  /** Extra pause after punctuation, in ms; `false` to disable. */
  punctuationDelay?: number | false;
  /** Fires once the full content is revealed (or `skip` is called). */
  onComplete?: () => void;
  /** Render a caret after the copy while typing. Defaults to `false`. */
  caret?: boolean;
  /** Surface variant forwarded to the panel slot. */
  surface?: PanelSurface;
  /**
   * Panel width. Defaults to `"100%"`;
   */
  width?: CSSProperties["width"];
  /**
   * Fixed panel height — the vertical room the copy grows into. Defaults to
   * `"8rem"`. The panel does not grow with the copy;
   */
  height?: CSSProperties["height"];
  /** Inline style merged onto the panel frame (overrides width/height). */
  style?: CSSProperties;
  /** Ref receiving the imperative `skip`/`restart` controls. */
  controllerRef?: Ref<TextPanelHandle>;
  className?: string;
  /** Polymorphic render for the panel slot. */
  render?: PanelProps["render"];
  /** Ref forwarded to the panel DOM node. */
  ref?: PanelProps["ref"];
  /** Override a slot's component (panel/text). */
  slots?: TextPanelSlots;
  /** Forward props to a slot's component. */
  slotProps?: TextPanelSlotProps;
}

/**
 * Headless typewriter panel. Composes {@link Panel} + {@link Text} with the
 * `useTypewriter` hook: content is revealed character-by-character inside the
 * surface. The panel is a fixed box that fills its parent's width
 * (`min-width: 100%`) with a fixed `height` (default `8rem`); it never grows
 * with the copy. An inner viewport wraps the copy on x and scrolls it on y, so
 * the frame's decorative overlays stay pinned. Carries no visuals — an
 * identity package skins the panel, copy, and caret. `data-typing` is present
 * on the panel while revealing (drives the caret); `skip`/`restart` are exposed
 * through `controllerRef`. The panel and copy are customizable via
 * `slots`/`slotProps`.
 */
export function TextPanel({
  content,
  speed,
  instant = false,
  autoStart,
  punctuationDelay,
  onComplete,
  caret = false,
  surface = "panel",
  width = "100%",
  height = "8rem",
  style,
  controllerRef,
  className,
  render,
  ref,
  slots,
  slotProps,
}: TextPanelProps) {
  const { lines, typing, skip, restart } = useTypewriter({
    content,
    speed: instant ? "instant" : speed,
    autoStart,
    punctuationDelay,
    onComplete,
  });

  // Render revealed lines with hard breaks between them so `\n` in content shows
  // as line breaks in any element — no `white-space: pre`/`<pre>` required.
  const revealedContent = lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));

  useImperativeHandle(controllerRef, () => ({ skip, restart }), [
    skip,
    restart,
  ]);

  const [PanelSlot, panelProps] = resolveSlot<PanelProps>(
    slots?.panel,
    Panel,
    { surface, className, render, ref },
    slotProps?.panel
  );
  const [TextSlot, textProps] = resolveSlot<TextProps>(
    slots?.text,
    Text,
    { children: revealedContent },
    slotProps?.text
  );

  return (
    <PanelSlot
      {...panelProps}
      data-typing={typing || undefined}
      className={cx(coreStyles.textPanel, panelProps.className)}
      style={{
        "--text-panel-width": width,
        "--text-panel-height": height,
        ...panelProps.style,
        ...style,
      }}
    >
      {/* Inner viewport: wraps the copy on x and scrolls it past the fixed frame. */}
      <ScrollArea.Root style={{ height: "100%" }}>
        <ScrollArea.Viewport
          data-textpanel-viewport=""
          style={{ height: "100%" }}
        >
          <ScrollArea.Content style={{ overflowWrap: "break-word" }}>
            <TextSlot {...textProps} />
            {caret && <span data-typewriter-caret aria-hidden="true" />}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </PanelSlot>
  );
}
