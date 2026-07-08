import { getKit, type Kit } from "@/decorators/withIdentity";
import type { ButtonProps } from "@blakedykes/core";
import type { StoryContext } from "@storybook/react-vite";

export const Flex = ({
  children,
  style = {},
}: {
  children?: React.ReactNode;
  style?: React.ComponentPropsWithoutRef<"div">["style"];
}) => {
  return (
    <div
      style={{
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export type StatusTextProps = {
  Component: React.ElementType;
  activeLabel: string;
  idleLabel?: string;
  doneLabel?: string;
  done: boolean;
  active: boolean;
};

export const StatusText = ({
  Component,
  activeLabel,
  idleLabel = "idle",
  doneLabel = "done",
  done,
  active,
}: StatusTextProps) => {
  const label = done ? doneLabel : active ? activeLabel : idleLabel;
  return <Component style={{ fontSize: 8, opacity: 0.5 }}>{label}</Component>;
};

export const ControlRow = ({
  Button,
  buttonProps,
  containerStyle = {},
}: {
  Button: React.ComponentType<ButtonProps>;
  buttonProps: ButtonProps[];
  containerStyle?: React.ComponentPropsWithoutRef<"div">["style"];
}) => {
  return (
    <Flex style={containerStyle}>
      {buttonProps.map((props, i) => (
        <Button
          key={typeof props.children === "string" ? props.children : i}
          {...props}
        />
      ))}
    </Flex>
  );
};
