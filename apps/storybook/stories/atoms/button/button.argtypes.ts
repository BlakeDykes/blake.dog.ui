import type { ArgTypes } from "@storybook/react-vite";
import type { ButtonProps } from "@blakedykes/core";

/**
 * Shared Button controls. `Button`'s props are identity-invariant — nes, ps2 and
 * core all use core's `ButtonProps` — so one module configures every Button story.
 * Authored by hand because docgen can't introspect these components (they return
 * `useRender(...)`, not JSX); see `.storybook/main.ts`.
 */
export const buttonArgTypes: Partial<ArgTypes<ButtonProps>> = {
  variant: {
    control: "inline-radio",
    options: ["solid", "outline", "ghost", "danger"],
    description:
      "Visual style; maps to `data-variant` for the skin to select on.",
    table: { category: "Appearance", defaultValue: { summary: "solid" } },
  },
  size: {
    control: "inline-radio",
    options: ["sm", "md", "lg"],
    description: "Size; maps to `data-size`.",
    table: { category: "Appearance", defaultValue: { summary: "md" } },
  },
  children: {
    control: "text",
    description: "Button label, rendered through the `text` slot.",
    table: { category: "Content" },
  },
  // Slot wiring isn't useful as interactive controls.
  slots: { table: { disable: true } },
  slotProps: { table: { disable: true } },
};
