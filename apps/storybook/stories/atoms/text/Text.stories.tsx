import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "@blakedykes/core";
import { withPanel } from "@/decorators/withPanel";

const meta: Meta = {
  title: "Atoms/Text",
  component: Text,
  decorators: [withPanel()],
};

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args, ctx) => {
    return <Text {...args}>Default</Text>;
  },
};

export default meta;
