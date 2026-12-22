"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ActionButtonVariant = "brass" | "ghost" | "ink";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: ActionButtonVariant;
  children: ReactNode;
};

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  brass: "salon-btn-brass",
  ghost: "salon-btn-ghost",
  ink: "salon-btn-ink",
};

export function ActionButton({
  variant,
  className,
  type = "button",
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={cn("salon-btn", VARIANT_CLASSES[variant], className)}
      {...props}>
      {children}
    </button>
  );
}
