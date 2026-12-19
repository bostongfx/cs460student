"use client";

// Adapted from Cojeev's button-group registry to use Vowscape's existing theme.
import * as React from "react";
import { cn } from "@/lib/utils";

const ButtonGroupContext = React.createContext<{
  value: string | undefined;
  change: (value: string) => void;
} | null>(null);

export type ButtonGroupProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function ButtonGroup({
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: ButtonGroupProps) {
  const [local, setLocal] = React.useState(defaultValue);
  return (
    <ButtonGroupContext.Provider
      value={{
        value: value ?? local,
        change: (next) => {
          if (value === undefined) setLocal(next);
          onValueChange?.(next);
        },
      }}
    >
      <div
        data-slot="button-group"
        role="group"
        className={cn("scene-button-group", className)}
        {...props}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}

export type ButtonGroupItemProps = React.ComponentProps<"button"> & {
  value: string;
};
export function ButtonGroupItem({
  value,
  onClick,
  className,
  type = "button",
  ...props
}: ButtonGroupItemProps) {
  const group = React.useContext(ButtonGroupContext);
  const pressed = group?.value === value;
  return (
    <button
      type={type}
      data-slot="button-group-item"
      data-state={pressed ? "on" : "off"}
      aria-pressed={pressed}
      className={cn("scene-button-group-item", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) group?.change(value);
      }}
      {...props}
    />
  );
}
