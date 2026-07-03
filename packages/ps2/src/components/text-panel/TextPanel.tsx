import {
  TextPanel as CoreTextPanel,
  cx,
  type TextPanelProps,
} from "@blakedykes/core";
import { Panel } from "@/components/panel";
import { Text } from "@/components/text";
import styles from "./TextPanel.module.scss";

/** PS2-skinned typewriter panel: glassy window, thin glowing caret. */
export function TextPanel({ className, slots, ...props }: TextPanelProps) {
  return (
    <CoreTextPanel
      {...props}
      // Default the surface + copy to the PS2-skinned slots; consumer can override.
      slots={{ panel: Panel, text: Text, ...slots }}
      className={cx(styles.textPanel, className)}
    />
  );
}
