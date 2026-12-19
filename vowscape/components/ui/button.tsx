import * as React from "react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "default",
  type = "button",
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "default" | "destructive";
}) {
  return (
    <button
      type={type}
      data-variant={variant}
      className={cn("ui-button", className)}
      {...props}
    />
  );
}
