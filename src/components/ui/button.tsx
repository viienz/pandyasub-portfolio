"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary";
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = "primary", className, href, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-terracotta focus:ring-offset-2 focus:ring-offset-gunmetal disabled:opacity-50 disabled:pointer-events-none px-6 py-3 text-base cursor-pointer";
    const variants = {
      primary: "bg-terracotta text-white hover:bg-terracotta/90",
      secondary: "border-2 border-ivory/20 bg-transparent text-ivory hover:border-ivory/50 hover:bg-ivory/5",
    };

    if (href) {
      return (
        <motion.a
          ref={ref as any}
          href={href}
          whileTap={{ scale: 0.97 }}
          className={cn(baseStyles, variants[variant], className)}
          {...(props as any)}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as any}
        whileTap={{ scale: 0.97 }}
        className={cn(baseStyles, variants[variant], className)}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
