import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "default", ...props }, ref) => {
    const base = "inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-none transition-colors";
    const variants: Record<string, string> = {
      default: "bg-gray-900 text-white hover:bg-gray-800",
      ghost: "bg-transparent text-gray-900 hover:bg-gray-100",
      outline: "border border-gray-300 text-gray-900 hover:bg-gray-50",
    };

    return (
      <button ref={ref} className={cn(base, variants[variant], className)} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
