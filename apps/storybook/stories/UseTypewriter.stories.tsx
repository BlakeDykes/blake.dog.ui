import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTypewriter } from "@blakedykes/core";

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
  fontSize: 18,
  minHeight: 80,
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

function StatusBar({ done, typing }: { done: boolean; typing: boolean }) {
  const label = done ? "done" : typing ? "typing…" : "idle";
  return <code style={{ fontSize: 11, opacity: 0.5 }}>{label}</code>;
}

// ---------------------------------------------------------------------------

export const Default: StoryObj = {
  render: () => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: "Hello, world. This is the typewriter hook.",
    });
    return (
      <div style={baseStyle}>
        <StatusBar done={done} typing={typing} />
        <span>{revealed}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnStyle} onClick={skip}>
            Skip
          </button>
          <button style={btnStyle} onClick={restart}>
            Restart
          </button>
        </div>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const Segments: StoryObj = {
  name: "Segments (NES boot sequence)",
  render: () => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: [
        { text: "SYSTEM READY", speed: "fast" },
        { text: "\n> LOADING...", speed: "normal", delay: 400 },
        { text: "\n> OK", speed: "slow", delay: 800 },
      ],
    });
    return (
      <div style={baseStyle}>
        <StatusBar done={done} typing={typing} />
        <pre style={{ margin: 0 }}>{revealed}</pre>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnStyle} onClick={skip}>
            Skip
          </button>
          <button style={btnStyle} onClick={restart}>
            Restart
          </button>
        </div>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const Instant: StoryObj = {
  render: () => {
    const { revealed, done, restart } = useTypewriter({
      content: "Instant mode skips animation entirely.",
      speed: "instant",
    });
    return (
      <div style={baseStyle}>
        <StatusBar done={done} typing={false} />
        <span>{revealed}</span>
        <button style={btnStyle} onClick={restart}>
          Restart
        </button>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------

export const ManualStart: StoryObj = {
  name: "Manual start (autoStart=false)",
  render: () => {
    const { revealed, done, typing, skip, restart } = useTypewriter({
      content: "This only starts when you click Play.",
      autoStart: false,
    });
    return (
      <div style={baseStyle}>
        <StatusBar done={done} typing={typing} />
        <span>{revealed || <em style={{ opacity: 0.4 }}>waiting…</em>}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnStyle} onClick={restart}>
            Play
          </button>
          <button style={btnStyle} onClick={skip}>
            Skip
          </button>
        </div>
      </div>
    );
  },
};
