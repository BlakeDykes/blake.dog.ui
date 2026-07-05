/**
 * @blakedykes/core contract manifest — the universal, identity-agnostic token
 * names every identity package must populate. Values here are placeholders
 * (`#000000` / zeros); the shared token build only reads the *names* to assert
 * identities against. Source of truth for `tokens/contract.json`.
 */
import { color, dimension, group, number } from "../../../build/tokens-dsl.ts";

export const contract = {
  _comment:
    "The universal contract — the stable, identity-agnostic token names every identity package MUST populate under [data-identity] and every component skin reads. NOT emitted to CSS by core (values here are placeholders); this file is the manifest the shared token build asserts identities against. Capability tokens an identity lacks (glow, scanline) are NOT here — they live as identity-specific primitives in their own packages.",
  color: color({
    accent: {
      primary: "#000000",
      "primary-hover": "#000000",
      "primary-active": "#000000",
      secondary: "#000000",
    },
    surface: {
      scene: "#000000",
      panel: "#000000",
      raised: "#000000",
      inset: "#000000",
    },
    text: {
      primary: "#000000",
      accent: "#000000",
      display: "#000000",
      shadow: "#000000",
    },
    border: {
      primary: "#000000",
      focus: "#000000",
    },
  }),
  text: group({
    size: dimension({
      xs: "10px",
      sm: "12px",
      md: "16px",
      lg: "24px",
      xl: "32px",
    }),
    shadow: group({
      offset: {
        x: "1px",
        y: "1px",
      },
      blur: "0px",
    }),
  }),
  "line-height": number({
    xs: 1.1,
    sm: 1.2,
    md: 1.3,
    lg: 1.4,
    xl: 1.5,
  }),
  border: group({
    width: dimension({
      top: "0px",
      right: "0px",
      bottom: "0px",
      left: "0px",
    }),
  }),
  font: group({
    family: {
      display: "sans-serif",
      accent: "sans-serif",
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
  radius: dimension({
    sm: "2px",
    md: "4px",
  }),
};
