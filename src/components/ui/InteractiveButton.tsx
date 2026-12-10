"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const interactiveButtonVariants = cva(
  [
    "group relative inline-flex items-center justify-center gap-2 font-mono uppercase tracking-wider",
    "select-none whitespace-nowrap",
    "transition-[color,background-color,border-color,box-shadow,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active:scale-[0.98]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-accent text-[#08090b] font-semibold border border-accent/80",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
          "hover:bg-[#7af2df] hover:-translate-y-[1px] hover:shadow-[0_8px_28px_-8px_rgba(94,234,212,0.55),inset_0_1px_0_rgba(255,255,255,0.45)]",
        ].join(" "),
        secondary: [
          "bg-white/[0.06] text-slate-100 font-medium border border-white/[0.12]",
          "hover:bg-white/[0.11] hover:border-accent/45 hover:text-white hover:-translate-y-[1px]",
          "hover:shadow-[0_8px_24px_-12px_rgba(94,234,212,0.35)]",
        ].join(" "),
        ghost: [
          "bg-transparent text-slate-400 font-medium border border-transparent",
          "hover:bg-white/[0.06] hover:text-white hover:border-white/[0.10]",
        ].join(" "),
        icon: [
          "bg-white/[0.06] text-slate-300 border border-white/[0.12]",
          "hover:bg-white/[0.12] hover:border-accent/45 hover:text-white",
        ].join(" "),
      },
      size: {
        sm: "h-9 px-3.5 text-[11px] rounded-lg",
        md: "h-10 px-4 text-xs rounded-xl",
        lg: "h-12 px-5 text-xs rounded-xl",
        pill: "h-9 px-4 text-[11px] rounded-full",
        icon: "h-9 w-9 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  }
);

type CursorMode = "action" | "external" | "copy" | "inspect" | "scroll";

interface SharedProps extends VariantProps<typeof interactiveButtonVariants> {
  className?: string;
  cursorMode?: CursorMode;
  children: React.ReactNode;
}

type ButtonProps = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: undefined;
  };

type AnchorProps = SharedProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
  };

export type InteractiveButtonProps = ButtonProps | AnchorProps;

export const InteractiveButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  InteractiveButtonProps
>(function InteractiveButton(
  { variant, size, className, cursorMode, children, ...props },
  ref
) {
  const classes = cn(interactiveButtonVariants({ variant, size }), className);

  if ("href" in props && typeof props.href === "string") {
    const isExternal = props.target === "_blank";
    const resolvedCursor = cursorMode ?? (isExternal ? "external" : "action");

    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        data-cursor={resolvedCursor}
        {...props}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as Omit<ButtonProps, keyof SharedProps>;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={buttonProps.type ?? "button"}
      className={classes}
      data-cursor={cursorMode ?? "action"}
      {...buttonProps}
    >
      {children}
    </button>
  );
});
