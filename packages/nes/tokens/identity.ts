/**
 * @blakedykes/nes identity layer — `[data-identity="nes"]` populates the core
 * contract, referencing the palette pool (kept as `var()` aliases by the build).
 * Source of truth for `tokens/identity.json`.
 */
import { color, dimension, group, refFrom } from "../../../build/tokens-dsl.ts";
import { primitives } from "./primitives.ts";

const ref = refFrom(primitives);

export const identity = {
  color: color({
    accent: {
      primary: ref("pal.red.bright"),
      "primary-hover": ref("pal.orange.bright"),
      "primary-active": ref("pal.red.dark"),
      secondary: ref("pal.blue.bright"),
    },
    surface: {
      scene: ref("pal.black"),
      panel: ref("pal.blue.dark"),
      raised: ref("pal.blue.bright"),
      inset: ref("pal.blue.darkest"),
    },
    text: {
      primary: ref("pal.white"),
      display: ref("pal.white"),
      accent: ref("pal.olive.bright"),
      shadow: ref("pal.black"),
    },
    border: {
      primary: ref("pal.white"),
      focus: ref("pal.olive.bright"),
    },
  }),
  text: group({
    size: { small: "12px", medium: "16px", large: "24px" },
    shadow: { offset: { x: "2px", y: "2px" }, blur: "0px" },
  }),
  border: group({
    width: { top: "3px", right: "3px", bottom: "3px", left: "3px" },
  }),
  font: group({
    family: {
      display: '"Press Start 2P", "Pixelify Sans", monospace',
      accent: '"Jacquard 12", "Press Start 2P", "Pixelify Sans", monospace',
    },
  }),
  space: dimension({
    1: "4px",
    2: "8px",
    3: "16px",
    4: "24px",
    5: "32px",
    6: "48px",
  }),
  radius: dimension({ sm: "0px", md: "0px" }),
};
