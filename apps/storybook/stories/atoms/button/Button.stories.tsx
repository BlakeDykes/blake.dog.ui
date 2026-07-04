import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@blakedykes/core";
import { getKit } from "@/decorators/withIdentity";
import { buttonArgTypes } from "./button.argtypes";

/**
 * `Button` skinned by the active identity. `variant`/`size` map to
 * `data-variant`/`data-size` for the skin to select on; the label renders
 * through the `text` slot. Flip the toolbar identity to reskin every story.
 */
const meta = {
  title: "Atoms/Button",
  component: Button,
  argTypes: buttonArgTypes,
  args: { children: "Press Start", variant: "solid", size: "md" },
  // Render through the active identity's Button so the controls drive a skinned
  // component; props are identical across identities.
  render: (args, ctx) => {
    const { Button } = getKit(ctx);
    return <Button {...args} />;
  },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Ghost: Story = { args: { variant: "ghost" } };
export const Large: Story = { args: { size: "lg", children: "Continue" } };
