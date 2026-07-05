import type { Preview } from "@storybook/react-vite";
import type { IndexEntry } from "storybook/internal/types";
import { withIdentity } from "@/decorators/withIdentity";
import { withFullScreen } from "@/decorators/withFullScreen";

import "@blakedykes/core/core.css";
import "@blakedykes/nes/styles.css";
import "@blakedykes/ps2/styles.css";

type PreviewWithSort = Omit<Preview, "parameters"> & {
  parameters?: NonNullable<Preview["parameters"]> & {
    options?: { storySort?: (a: IndexEntry, b: IndexEntry) => number };
  };
};

const preview: PreviewWithSort = {
  // Generate an autodocs Docs page per component. Without this tag no Docs page
  // exists, and the SB9 Controls panel only renders Name + Control (no
  // Description column) — so hand-authored argType descriptions never surface.
  tags: ["autodocs"],
  globalTypes: {
    identity: {
      description: "Console identity (sets data-identity on <html>)",
      toolbar: {
        title: "Identity",
        icon: "paintbrush",
        items: ["nes", "ps2"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { identity: "nes" },
  decorators: [withFullScreen, withIdentity],
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    options: {
      storySort: (a, b) =>
        a.title === b.title
          ? 0
          : a.title.localeCompare(b.title, undefined, { numeric: true }),
    },
  },
};

export default preview;
