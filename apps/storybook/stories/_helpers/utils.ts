import type { ArgTypes } from "@storybook/react-vite";

export const disableArgs = (...args: string[]): Partial<ArgTypes<any>>[] =>
  args.map((arg) => ({
    [arg]: {
      table: {
        disable: true,
      },
    },
  }));

export const removeArgs = (...args: string[]): Partial<ArgTypes<any>>[] =>
  args.map((arg) => ({
    [arg]: {
      control: false,
    },
  }));
