import type { Decorator } from "@storybook/react-vite";
import type { PanelSurface } from "@blakedykes/core";
import { getKit } from "./withIdentity";

export const withPanel =
  (surface: PanelSurface = "panel"): Decorator =>
  (Story, context) => {
    const { Panel } = getKit(context);
    return (
      <Panel surface={surface}>
        <Story />
      </Panel>
    );
  };
