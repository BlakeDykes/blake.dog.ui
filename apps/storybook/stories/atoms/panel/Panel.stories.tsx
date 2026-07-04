import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel } from "@blakedykes/core";
import { getKit } from "@/decorators/withIdentity";

/**
 * The MUI-style slots API on `Button`. The label is rendered through the `text`
 * slot — a (skinned) `Text` by default. `slotProps.text` forwards props to it;
 * `slots.text` swaps the component entirely. Shown under `data-identity="nes"`
 * so the default label keeps the NES text treatment.
 */
const meta: Meta = {
  title: "Atoms/Panel",
  component: Panel,
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args, ctx) => {
    const { Panel } = getKit(ctx);
    return (
      <Panel
        {...args}
        style={{
          width: "50%",
          height: "30%",
        }}
      />
    );
  },
};
