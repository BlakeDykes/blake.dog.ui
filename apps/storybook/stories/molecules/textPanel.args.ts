import type { TextPanelProps } from "@blakedykes/core";
import type { Args, ArgTypes } from "@storybook/react-vite";

export const defaultText =
  "It is dangerous to go alone. Take this, and may it light your path.";

export const defaultLongText =
  "The ancient terminal flickers to life, streaming line after line of arcane " +
  "diagnostics across the cracked glass. It even prints an impossibly long " +
  "unbroken token — " +
  "Supercalifragilisticexpialidociousantidisestablishmentarianismpneumonoultramicroscopicsilicovolcanoconiosis" +
  " — which must break to fit. The panel holds a fixed size, so the viewport " +
  "scrolls vertically for the rest of the message.";

/**
 * Shared Button controls. `Button`'s props are identity-invariant — nes, ps2 and
 * core all use core's `ButtonProps` — so one module configures every Button story.
 * Authored by hand because docgen can't introspect these components (they return
 * `useRender(...)`, not JSX); see `.storybook/main.ts`.
 */
export const defaultArgTypes: Partial<ArgTypes<TextPanelProps>> = {
  content: {
    control: "text",
  },
  speed: {
    control: "inline-radio",
    options: ["default", "slow", "normal", "fast"],
  },
  instant: {
    control: "boolean",
  },
  autoStart: {
    control: "boolean",
  },
  punctuationDelay: {
    control: "number",
  },
  caret: {
    control: "boolean",
  },
  surface: {
    control: "inline-radio",
    options: ["panel", "raised", "inset"],
  },
};

export const defaultArgs: Partial<Args> = {
  content: defaultText,
  speed: "default",
  instant: false,
  autoStart: true,
  punctuationDelay: 20,
  caret: false,
  surface: "panel",

  // no control
  height: "8rem",
  width: "550px",
  style: {
    minWidth: "375px",
  },
};
