"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const baseStyles = "inline-flex items-center justify-center font-sans font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const variantsMap = {
  primary: "bg-ira-deep text-ira-cream hover:bg-ira-deep/90",
  secondary: "bg-ira-beige text-ira-deep hover:bg-ira-warm-tan/50",
  outline: "border border-ira-deep text-ira-deep hover:bg-ira-deep hover:text-ira-cream",
  ghost: "text-ira-deep hover:bg-ira-beige/50",
};

const sizesMap = {
  sm: "h-9 px-4 text-sm rounded-full",
  md: "h-12 px-8 text-base rounded-full",
  lg: "h-14 px-10 text-lg rounded-full",
};

export function buttonVariants({ variant = "primary", size = "md", className }: { variant?: keyof typeof variantsMap, size?: keyof typeof sizesMap, className?: string } = {}) {
  return cn(baseStyles, variantsMap[variant], sizesMap[size], className);
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, cn };
