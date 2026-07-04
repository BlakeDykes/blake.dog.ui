import type { Decorator, StoryContext } from "@storybook/react-vite";
import * as Nes from "@blakedykes/nes";
import * as Ps2 from "@blakedykes/ps2";

export const IDENTITIES = ["nes", "ps2"] as const;
export type Identity = (typeof IDENTITIES)[number];

export const KITS = { nes: Nes, ps2: Ps2 } as const;
export type Kit = (typeof KITS)[Identity];

// Accepts a story context with any args (getKit only reads the stashed kit, so
// it shouldn't constrain the story's arg type).
export const getKit = (ctx: StoryContext<any>): Kit =>
  (ctx as StoryContext<any> & { kit: Kit }).kit;

const getIdentity = (ctx: StoryContext): Identity =>
  (ctx.parameters as StoryContext["parameters"] & { identity: Identity })
    .identity ??
  (ctx.globals as StoryContext["globals"] & { identity: Identity }).identity ??
  "nes";

export const withIdentity: Decorator = (Story, context) => {
  const identity = getIdentity(context);
  Object.assign(context, { kit: KITS[identity] });

  return (
    <div
      data-identity={identity}
      style={{
        background: "var(--color-surface-scene)",
      }}
    >
      <Story />
    </div>
  );
};
