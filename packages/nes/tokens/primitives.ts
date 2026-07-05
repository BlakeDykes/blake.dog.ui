/**
 * @blakedykes/nes structural layer — the NES (2C07) hardware palette pool
 * (`--pal-*`). No references. Source of truth for `tokens/primitives.json`.
 */
import { color } from "../../../build/tokens-dsl.ts";

export const primitives = {
  pal: color({
    black: "#000000",
    white: "#ffffff",
    gray: {
      darkest: "#4e4e4e",
      dark: "#626262",
      bright: "#ababab",
      tint: "#b8b8b8",
    },
    blue: {
      darkest: "#002263",
      dark: "#1251a8",
      bright: "#62a1fa",
      tint: "#c4ddff",
    },
    indigo: {
      darkest: "#0d107d",
      dark: "#3438cb",
      bright: "#8589ff",
      tint: "#d1d3ff",
    },
    violet: {
      darkest: "#2b027d",
      dark: "#5c24cb",
      bright: "#ac75ff",
      tint: "#e1cbff",
    },
    purple: {
      darkest: "#440063",
      dark: "#7e19a8",
      bright: "#cf6afa",
      tint: "#efc7ff",
    },
    crimson: {
      darkest: "#530036",
      dark: "#921b6b",
      bright: "#e36cbc",
      tint: "#f6c8e7",
    },
    red: {
      darkest: "#530502",
      dark: "#922924",
      bright: "#e37975",
      tint: "#f6cdcb",
    },
    orange: {
      darkest: "#441500",
      dark: "#7e3f00",
      bright: "#cf9037",
      tint: "#efd6b3",
    },
    olive: {
      darkest: "#2b2700",
      dark: "#5c5700",
      bright: "#aca814",
      tint: "#e1dfa6",
    },
    chartreuse: {
      darkest: "#0d3600",
      dark: "#346b00",
      bright: "#85bc14",
      tint: "#d1e7a6",
    },
    green: {
      darkest: "#003e00",
      dark: "#127600",
      bright: "#62c737",
      tint: "#c4ebb3",
    },
    emerald: {
      darkest: "#003d02",
      dark: "#007424",
      bright: "#4ec575",
      tint: "#bcebcb",
    },
    teal: {
      darkest: "#003336",
      dark: "#00676b",
      bright: "#4eb7bc",
      tint: "#bce5e7",
    },
  }),
};
