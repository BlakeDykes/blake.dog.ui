const multiNewlineRegex = /\n+/;
export const splitNewLines = (segment: string): string[] => {
  return segment.split(multiNewlineRegex);
};
