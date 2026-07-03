import {
  TextPanel as CoreTextPanel,
  cx,
  type TextPanelProps,
} from "@blakedykes/core";
import { Panel } from "@/components/panel";
import { Text } from "@/components/text";
import styles from "./TextPanel.module.scss";

/** NES-skinned typewriter panel: hard-bordered window, blocky bitmap caret. */
export function TextPanel({ className, slots, ...props }: TextPanelProps) {
  return (
    <CoreTextPanel
      {...props}
      // Default the surface + copy to the NES-skinned slots; consumer can override.
      slots={{ panel: Panel, text: Text, ...slots }}
      className={cx(styles.textPanel, className)}
    />
  );
}
