import type { ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { cn } from "../lib/utils";
import {
  ButtonGroupContext,
  type ButtonGroupContextValue,
  type ButtonProps,
} from "./button";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export type ButtonGroupProps = Omit<ComponentProps<"div">, "color"> & {
  variant?: ButtonProps["variant"];
  color?: ButtonProps["color"];
  size?: ButtonProps["size"];
  radius?: ButtonProps["radius"];
  orientation?: ButtonGroupOrientation;
  fullWidth?: boolean;
  isDisabled?: boolean;
};

export function ButtonGroup(props: ButtonGroupProps) {
  const [local, others] = splitProps(props, [
    "variant",
    "color",
    "size",
    "radius",
    "orientation",
    "fullWidth",
    "isDisabled",
    "class",
    "children",
  ]);

  const orientation = () => local.orientation ?? "horizontal";
  const isVertical = () => orientation() === "vertical";

  const contextValue: ButtonGroupContextValue = {
    variant: () => local.variant,
    color: () => local.color,
    size: () => local.size,
    radius: () => local.radius,
    disabled: () => local.isDisabled,
  };

  return (
    <ButtonGroupContext.Provider value={contextValue}>
      <div
        role="group"
        aria-orientation={orientation()}
        class={cn(
          "inline-flex items-center justify-center",
          local.fullWidth && "flex w-full [&>*]:flex-1",
          isVertical()
            ? "flex-col [&>*]:w-full [&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none"
            : "flex-row [&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
          "[&>*:focus-visible]:z-10 [&>*:hover]:z-[1]",
          local.class,
        )}
        {...others}
      >
        {local.children}
      </div>
    </ButtonGroupContext.Provider>
  );
}
