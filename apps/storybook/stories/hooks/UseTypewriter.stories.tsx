import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTypewriter } from "@blakedykes/core";
import { getKit } from "@/decorators/withIdentity";

/**
 * `useTypewriter` — headless character-reveal hook from `@blakedykes/core`.
 * Supports a single string, an array of strings, or an array of `TypewriterSegment`
 * objects with per-segment speed and inter-segment delay. Identity packages wire
 * this into their styled Text/Heading components.
 */
const meta: Meta = {
  title: "Hooks/useTypewriter",
  parameters: { layout: "centered" },
};
export default meta;

const baseStyle: React.CSSProperties = {
  fontFamily: "monospace",
  // fontSize: 18,
  minHeight: 150,
  display: "flex",
  flexDirection: "column",
  gap: 12,
  alignItems: "flex-start",
};

const btnStyle: React.CSSProperties = {
  fontFamily: "monospace",
  fontSize: 12,
  padding: "4px 10px",
  cursor: "pointer",
};

function StatusBar({
  Component,
  done,
  typing,
}: {
  Component: React.ElementType;
  done: boolean;
  typing: boolean;
}) {
  const label = done ? "done" : typing ? "typing…" : "idle";
  return <Component style={{ fontSize: 8, opacity: 0.5 }}>{label}</Component>;
}

// ---------------------------------------------------------------------------

export const Default: StoryObj = {
  render: (_, ctx) => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: "Hello, world. This is the typewriter hook.",
    });
    const { Button, Text } = getKit(ctx);
    return (
      <div style={baseStyle}>
        <StatusBar Component={Text} done={done} typing={typing} />
        <Text>{revealed}</Text>
        <div style={{ display: "flex", gap: 8 }}>
          <Button style={btnStyle} onClick={skip}>
            Skip
          </Button>
          <Button style={btnStyle} onClick={restart}>
            Restart
          </Button>
        </div>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const Segments: StoryObj = {
  name: "Segments (NES boot sequence)",
  render: (_, ctx) => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: [
        { text: "SYSTEM READY", speed: "fast" },
        { text: "\n> LOADING...", speed: "normal", delay: 400 },
        { text: "\n> OK", speed: "slow", delay: 800 },
      ],
    });

    const { Button, Text } = getKit(ctx);

    return (
      <div style={baseStyle}>
        <StatusBar Component={Text} done={done} typing={typing} />
        <Text style={{ margin: 0 }}>{revealed}</Text>
        <div style={{ display: "flex", gap: 8 }}>
          <Button style={btnStyle} onClick={skip}>
            Skip
          </Button>
          <Button style={btnStyle} onClick={restart}>
            Restart
          </Button>
        </div>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const Instant: StoryObj = {
  render: (_, ctx) => {
    const { revealed, done, restart } = useTypewriter({
      content: "Instant mode skips animation entirely.",
      speed: "instant",
    });
    const { Button, Text } = getKit(ctx);

    return (
      <div style={baseStyle}>
        <StatusBar Component={Text} done={done} typing={false} />
        <Text>{revealed}</Text>
        <Button style={btnStyle} onClick={restart}>
          Restart
        </Button>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const ManualStart: StoryObj = {
  name: "Manual start (autoStart=false)",
  render: (_, ctx) => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: "This only starts when you click Play.",
      autoStart: false,
    });

    const { Button, Text } = getKit(ctx);

    return (
      <div style={baseStyle}>
        <StatusBar Component={Text} done={done} typing={typing} />
        <Text>{revealed || <em style={{ opacity: 0.4 }}>waiting…</em>}</Text>
        <div style={{ display: "flex", gap: 8 }}>
          <Button style={btnStyle} onClick={skip}>
            Skip
          </Button>
          <Button style={btnStyle} onClick={restart}>
            Play
          </Button>
        </div>
      </div>
    );
  },
};
