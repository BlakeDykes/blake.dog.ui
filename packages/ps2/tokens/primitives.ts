/**
 * @blakedykes/ps2 structural layer — the PS2 chrome/neon pool plus the PS2-only
 * glow/scanline capability recipes (`--ps2-*`). No references.
 * Source of truth for `tokens/primitives.json`.
 */
import { color, token } from "../../../build/tokens-dsl.ts";

export const primitives = {
  ps2: color({
    "metal-50": "#E8EDF2",
    "metal-200": "#AEBAC7",
    "metal-500": "#5B6B7D",
    "metal-800": "#212A35",
    "metal-950": "#0B0F14",
    "base-black": "#04060A",
    "base-900": "#0A0E16",
    "base-800": "#10151F",
    glass: "rgba(16, 21, 31, 0.72)",
    cyan: "#18C8F0",
    "cyan-bright": "#5FE0FF",
    "cyan-deep": "#0A92B8",
    magenta: "#FF2EA6",
    gold: "#F2C84B",
    "bevel-light": "rgba(255, 255, 255, 0.25)",
    "bevel-dark": "rgba(0, 0, 0, 0.45)",
    glow: token("0 0 16px", "other"),
    scanline: token(
      "repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.18) 2px 3px)",
      "other"
    ),
  }),
};
