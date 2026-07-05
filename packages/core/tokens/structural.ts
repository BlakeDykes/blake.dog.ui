/**
 * @blakedykes/core structural layer — identity-agnostic scaffolding (z-index,
 * focus-ring metrics, motion). No references.
 * Source of truth for `tokens/structural.json`.
 */
import {
  dimension,
  duration,
  group,
  number,
} from "../../../build/tokens-dsl.ts";

export const structural = {
  z: number({
    hud: 100,
    overlay: 1000,
    menu: 1100,
    modal: 1200,
    toast: 1400,
    tooltip: 1600,
  }),
  "focus-ring": dimension({
    width: "2px",
    offset: "2px",
  }),
  motion: group({
    duration: duration({
      fast: "120ms",
      normal: "200ms",
    }),
    easing: "cubic-bezier(0.2, 0, 0, 1)",
  }),
};
