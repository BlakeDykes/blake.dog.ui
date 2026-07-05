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

export const Variants: Story = {
  render: (props, ctx) => {
    const { Button } = getKit(ctx);
    return (
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Button {...props} variant="solid">
          Button(solid)
        </Button>
        <Button {...props} variant="outline">
          Button(outline)
        </Button>
        <Button {...props} variant="text">
          Button(text)
        </Button>
      </div>
    );
  },
};

export const Sizes: Story = {
  render: (props, ctx) => {
    const { Button } = getKit(ctx);
    return (
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Button {...props} size="xs">
          Button(xs)
        </Button>
        <Button {...props} size="sm">
          Button(sm)
        </Button>
        <Button {...props} size="md">
          Button(md)
        </Button>
        <Button {...props} size="lg">
          Button(lg)
        </Button>
        <Button {...props} size="xl">
          Button(xl)
        </Button>
      </div>
    );
  },
};
