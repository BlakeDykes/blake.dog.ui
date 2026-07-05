import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text as CoreText } from "@blakedykes/core";
import { withPanel } from "@/decorators/withPanel";
import { getKit } from "@/decorators/withIdentity";

const meta: Meta = {
  title: "Atoms/Text",
  component: CoreText,
  decorators: [withPanel()],
};

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args, ctx) => {
    const { Text } = getKit(ctx);
    return <Text {...args}>Default</Text>;
  },
};

export default meta;
