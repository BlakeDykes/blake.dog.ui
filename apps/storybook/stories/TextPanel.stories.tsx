import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import * as Nes from "@blakedykes/nes";
import * as Ps2 from "@blakedykes/ps2";
import type { TextPanelHandle } from "@blakedykes/nes";

/**
 * `TextPanel` — a headless composition of `Panel` + `Text` + the `useTypewriter`
 * hook. Content is revealed character-by-character inside the surface; `caret`
 * adds a blinking cursor while typing (`[data-typing]`), and `controllerRef`
 * exposes imperative `skip`/`restart`. Identity packages skin the panel, copy,
 * and caret — the same component reskins across consoles with no code change.
 */
const meta: Meta = {
  title: "Molecules/TextPanel",
  parameters: { layout: "fullscreen" },
};
export default meta;

const { TextPanel, Button } = Nes;

/** A padded, identity-scoped stage matching the other skinned-component stories. */
function Scene({
  identity = "nes",
  children,
}: {
  identity?: "nes" | "ps2";
  children: React.ReactNode;
}) {
  return (
    <div
      data-identity={identity}
      style={{
        padding: 32,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        alignItems: "flex-start",
        background: "var(--color-surface-scene)",
      }}
    >
      {children}
    </div>
  );
}

const PROSE =
  "It is dangerous to go alone. Take this, and may it light your path.";

const LONG_PROSE =
  "The ancient terminal flickers to life, streaming line after line of arcane " +
  "diagnostics across the cracked glass. It even prints an impossibly long " +
  "unbroken token — " +
  "Supercalifragilisticexpialidociousantidisestablishmentarianismpneumonoultramicroscopicsilicovolcanoconiosis" +
  " — which must break to fit. The panel holds a fixed size, so the viewport " +
  "scrolls vertically for the rest of the message.";

// ---------------------------------------------------------------------------

export const Default: StoryObj = {
  render: () => (
    <Scene>
      <TextPanel content={PROSE} caret />
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Scrolling: StoryObj = {
  name: "Fixed size (wrap + scroll)",
  render: () => (
    <Scene>
      {/* Narrow parent: the panel fills its width (min-width: 100%), the copy
          wraps on x, and — held to its fixed height — scrolls on y. */}
      <div style={{ width: 380 }}>
        <TextPanel content={LONG_PROSE} speed="fast" caret />
      </div>
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Surfaces: StoryObj = {
  render: () => (
    <Scene>
      <TextPanel surface="panel" content="Surface: panel (default)." caret />
      <TextPanel surface="raised" content="Surface: raised." caret />
      <TextPanel surface="inset" content="Surface: inset." caret />
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Segments: StoryObj = {
  name: "Segments (boot sequence)",
  render: () => (
    <Scene>
      <TextPanel
        caret
        content={[
          { text: "SYSTEM READY", speed: "fast" },
          { text: "\n> LOADING...", speed: "normal", delay: 400 },
          { text: "\n> OK", speed: "slow", delay: 800 },
        ]}
        slotProps={{ text: { render: <pre style={{ margin: 0 }} /> } }}
      />
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Caret: StoryObj = {
  name: "Caret (on vs off)",
  render: () => (
    <Scene>
      <TextPanel content="caret: on — a cursor blinks while typing." caret />
      <TextPanel content="caret: off — text reveals with no cursor." />
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Instant: StoryObj = {
  name: "Instant (no animation)",
  render: () => (
    <Scene>
      <TextPanel
        instant
        content="instant: full content revealed immediately."
      />
    </Scene>
  ),
};

// ---------------------------------------------------------------------------

export const Controls: StoryObj = {
  name: "Controls (skip / restart)",
  render: () => {
    const ref = useRef<TextPanelHandle>(null);
    return (
      <Scene>
        <TextPanel controllerRef={ref} content={PROSE} caret />
        <div style={{ display: "flex", gap: 8 }}>
          <Button size="sm" onClick={() => ref.current?.skip()}>
            Skip
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => ref.current?.restart()}
          >
            Restart
          </Button>
        </div>
      </Scene>
    );
  },
};

// ---------------------------------------------------------------------------

export const OnComplete: StoryObj = {
  name: "onComplete (advance on done)",
  render: () => {
    const [done, setDone] = useState(false);
    return (
      <Scene>
        <TextPanel
          content="Loading the next area..."
          caret
          onComplete={() => setDone(true)}
        />
        {done && (
          <TextPanel surface="raised" content="> Ready. Press start." caret />
        )}
      </Scene>
    );
  },
};

// ---------------------------------------------------------------------------

/** The architectural proof: one component, two consoles, no code difference. */
export const Identities: StoryObj = {
  name: "Identities (nes / ps2)",
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 320px" }}>
        <Scene identity="nes">
          <Nes.TextPanel content={PROSE} caret />
        </Scene>
      </div>
      <div style={{ flex: "1 1 320px" }}>
        <Scene identity="ps2">
          <Ps2.TextPanel content={PROSE} caret />
        </Scene>
      </div>
    </div>
  ),
};
