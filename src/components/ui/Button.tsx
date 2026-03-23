"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn, focusRing, transitionInteractive, pressable, pressableStrong } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "link";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] font-semibold " +
    pressableStrong,
  secondary:
    "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--surface-hover)] " + pressable,
  ghost: "text-[var(--foreground)] hover:bg-[var(--surface-hover)] " + pressable,
  outline:
    "border border-[var(--border)] bg-transparent hover:bg-[var(--surface-hover)] " + pressable,
  link: "text-[var(--primary)] hover:underline underline-offset-4 rounded-sm " + transitionInteractive,
};

const sizeStyles = {
  sm: "h-9 px-4 text-[14px] rounded-xl",
  md: "h-11 px-5 text-[14px] rounded-xl",
  lg: "h-12 px-6 text-[16px] rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center font-medium disabled:opacity-40 disabled:pointer-events-none",
        transitionInteractive,
        variant !== "link" && focusRing,
        variantStyles[variant],
        variant === "link" && cn(focusRing, "rounded-sm"),
        sizeStyles[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
