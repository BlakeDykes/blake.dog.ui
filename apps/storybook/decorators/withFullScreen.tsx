import type { Decorator } from "@storybook/react-vite";

export const withFullScreen: Decorator = (Story, context) => {
  console.log(context);
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <Story />
    </div>
  );
};
