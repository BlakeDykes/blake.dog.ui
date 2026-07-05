export const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type Sizes = (typeof SIZES)[number];
