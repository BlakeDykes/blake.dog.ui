import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import {
  TextPanel,
  type ButtonProps,
  type TextPanelHandle,
} from "@blakedykes/core";
import { getKit } from "@/decorators/withIdentity";
import { ControlRow, Flex } from "../_helpers/components";
import { defaultArgs, defaultArgTypes, defaultText } from "./textPanel.args";
import { disableArgs, getArgKey } from "../_helpers/utils";

/**
 * `TextPanel` — a headless composition of `Panel` + `Text` + the `useTypewriter`
 * hook. Content is revealed character-by-character inside the surface; `caret`
 * adds a blinking cursor while typing (`[data-typing]`), and `controllerRef`
 * exposes imperative `skip`/`restart`. Identity packages skin the panel, copy,
 * and caret — the same component reskins across consoles with no code change.
 */
const meta: Meta = {
  title: "Molecules/TextPanel",
  component: TextPanel,
  parameters: { layout: "fullscreen" },
  argTypes: defaultArgTypes,
  args: defaultArgs,
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args, ctx) => {
    const ref = useRef<TextPanelHandle>(null);
    const { TextPanel, Button } = getKit(ctx);
    return (
      <Flex style={{ flexDirection: "column" }}>
        <TextPanel {...args} controllerRef={ref} />
        <TextPanelControl
          Button={Button}
          handleSkip={() => ref.current?.skip()}
          handleRestart={() => ref.current?.restart()}
        />
      </Flex>
    );
  },
};

export const Segments: Story = {
  argTypes: {
    content: {
      control: "object",
    },
  },
  args: {
    content: [
      { text: "SYSTEM READY", speed: "fast" },
      { text: "\n> LOADING...", speed: "normal", delay: 400 },
      { text: "\n> OK", speed: "slow", delay: 800 },
    ],
  },
  render: (args, ctx) => {
    const ref = useRef<TextPanelHandle>(null);
    const { TextPanel, Button } = getKit(ctx);
    const key = getArgKey(args);
    return (
      <Flex style={{ flexDirection: "column" }}>
        <TextPanel key={key} {...args} controllerRef={ref} />
        <TextPanelControl
          Button={Button}
          handleSkip={() => ref.current?.skip()}
          handleRestart={() => ref.current?.restart()}
        />
      </Flex>
    );
  },
};

// ---------------------------------------------------------------------------

// export const Segments: StoryObj = {
//   name: "Segments (boot sequence)",
//   render: () => (
//     <Scene>
//       <TextPanel
//         caret
//         content={[
//           { text: "SYSTEM READY", speed: "fast" },
//           { text: "\n> LOADING...", speed: "normal", delay: 400 },
//           { text: "\n> OK", speed: "slow", delay: 800 },
//         ]}
//         slotProps={{ text: { render: <pre style={{ margin: 0 }} /> } }}
//       />
//     </Scene>
//   ),
// };

// // ---------------------------------------------------------------------------

// export const Caret: StoryObj = {
//   name: "Caret (on vs off)",
//   render: () => (
//     <Scene>
//       <TextPanel content="caret: on — a cursor blinks while typing." caret/>
//       <TextPanel content="caret: off — text reveals with no cursor." />
//     </Scene>
//   ),
// };

// // ---------------------------------------------------------------------------

// export const Instant: StoryObj = {
//   name: "Instant (no animation)",
//   render: () => (
//     <Scene>
//       <TextPanel
//         instant
//         content="instant: full content revealed immediately."
//       />
//     </Scene>
//   ),
// };

// // ---------------------------------------------------------------------------

// export const Controls: StoryObj = {
//   name: "Controls (skip / restart)",
//   render: () => {
//     const ref = useRef<TextPanelHandle>(null);
//     return (
//       <Scene>
//         <TextPanel controllerRef={ref} content={PROSE} caret />
//         <div style={{ display: "flex", gap: 8 }}>
//           <Button size="sm" onClick={() => ref.current?.skip()}>
//             Skip
//           </Button>
//           <Button
//             size="sm"
//             variant="text"
//             onClick={() => ref.current?.restart()}
//           >
//             Restart
//           </Button>
//         </div>
//       </Scene>
//     );
//   },
// };

// // ---------------------------------------------------------------------------

// export const OnComplete: StoryObj = {
//   name: "onComplete (advance on done)",
//   render: () => {
//     const [done, setDone] = useState(false);
//     return (
//       <Scene>
//         <TextPanel
//           content="Loading the next area..."
//           caret
//           onComplete={() => setDone(true)}
//         />
//         {done && (
//           <TextPanel surface="raised" content="> Ready. Press start." caret />
//         )}
//       </Scene>
//     );
//   },
// };

// // ---------------------------------------------------------------------------

// /** The architectural proof: one component, two consoles, no code difference. */
// export const Identities: StoryObj = {
//   name: "Identities (nes / ps2)",
//   render: () => (
//     <div style={{ display: "flex", flexWrap: "wrap" }}>
//       <div style={{ flex: "1 1 320px" }}>
//         <Scene identity="nes">
//           <Nes.TextPanel content={PROSE} caret />
//         </Scene>
//       </div>
//       <div style={{ flex: "1 1 320px" }}>
//         <Scene identity="ps2">
//           <Ps2.TextPanel content={PROSE} caret />
//         </Scene>
//       </div>
//     </div>
//   ),
// };

function TextPanelControl({
  Button,
  handleSkip,
  handleRestart,
}: {
  Button: React.ComponentType<ButtonProps>;
  handleSkip?: () => void;
  handleRestart?: () => void;
}) {
  return (
    <ControlRow
      containerStyle={{
        alignSelf: "flex-end",
      }}
      Button={Button}
      buttonProps={[
        {
          onClick: handleRestart,
          children: "Restart",
        },
        {
          variant: "outline",
          onClick: handleSkip,
          children: "Skip",
        },
      ]}
    />
  );
}
