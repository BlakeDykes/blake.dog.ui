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

/**
 * Stable remount key derived from args. `useTypewriter` snapshots `content`/`speed`
 * on mount and ignores later prop changes, so stories force a remount (via `key`)
 * whenever a control is edited — otherwise the panel keeps its mount-time content.
 */
export const getArgKey = (args: Record<string, any>) =>
  args ? JSON.stringify(args) : "undefined";
