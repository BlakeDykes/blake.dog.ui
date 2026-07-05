/**
 * @blakedykes/ps2 identity layer — `[data-identity="ps2"]` populates the core
 * contract, referencing the chrome/neon pool (kept as `var()` aliases by the
 * build). Source of truth for `tokens/identity.json`.
 */
import {
  color,
  dimension,
  group,
  number,
  refFrom,
} from "../../../build/tokens-dsl.ts";
import { primitives } from "./primitives.ts";

const ref = refFrom(primitives);

export const identity = {
  color: color({
    accent: {
      primary: ref("ps2.cyan"),
      "primary-hover": ref("ps2.cyan-bright"),
      "primary-active": ref("ps2.cyan-deep"),
      secondary: ref("ps2.magenta"),
    },
    surface: {
      scene: ref("ps2.base-black"),
      panel: ref("ps2.glass"),
      raised: ref("ps2.metal-500"),
      inset: ref("ps2.metal-800"),
    },
    text: {
      primary: ref("ps2.metal-50"),
      accent: ref("ps2.cyan"),
      display: ref("ps2.base-black"),
      shadow: ref("ps2.base-black"),
    },
    border: {
      primary: ref("ps2.metal-500"),
      focus: ref("ps2.cyan"),
    },
  }),
  text: group({
    size: { xs: "10", sm: "12px", md: "16px", lg: "24px", xl: "32px" },
    shadow: { offset: { x: "1px", y: "1px" }, blur: "0px" },
  }),
  border: group({
    width: { top: "1px", right: "1px", bottom: "1px", left: "1px" },
  }),
  font: group({
    family: {
      display: '"Blinker", sans-serif',
      accent: '"Blinker", sans-serif',
    },
  }),
  space: dimension({
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "24px",
    6: "32px",
  }),
  "line-height": number({
    xs: 1.1,
    sm: 1.2,
    md: 1.3,
    lg: 1.4,
    xl: 1.5,
  }),
  radius: dimension({ sm: "2px", md: "6px" }),
};
