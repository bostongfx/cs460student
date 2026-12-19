"use client";

// Adapted from Cojeev's shadcn registry menubar for Vowscape's theme.
// Radix retains ownership of keyboard navigation, dismissal, and focus return.
import * as React from "react";
import * as Primitive from "@radix-ui/react-menubar";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      data-slot="menubar"
      className={cn("design-menubar", className)}
      {...props}
    />
  );
}
export function MenubarMenu(
  props: React.ComponentProps<typeof Primitive.Menu>
) {
  return <Primitive.Menu {...props} />;
}
export function MenubarTrigger({
  className,
  children,
  chevron = true,
  ...props
}: React.ComponentProps<typeof Primitive.Trigger> & { chevron?: boolean }) {
  return (
    <Primitive.Trigger
      data-slot="menubar-trigger"
      className={cn("design-menu-trigger", className)}
      {...props}
    >
      {props.asChild ? (
        children
      ) : (
        <>
          {children}
          {chevron && <ChevronDown size={14} aria-hidden="true" />}
        </>
      )}
    </Primitive.Trigger>
  );
}
export function MenubarContent({
  className,
  sideOffset = 10,
  ...props
}: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="menubar-content"
        sideOffset={sideOffset}
        className={cn("design-menu-content", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
export function MenubarItem({
  className,
  ...props
}: React.ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      data-slot="menubar-item"
      className={cn("design-menu-item", className)}
      {...props}
    />
  );
}
export function MenubarCheckboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn("design-menu-item", className)}
      {...props}
    >
      {children}
      <Primitive.ItemIndicator>
        <Check size={14} aria-hidden="true" />
      </Primitive.ItemIndicator>
    </Primitive.CheckboxItem>
  );
}
