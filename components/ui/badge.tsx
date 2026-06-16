import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants: Record<string, string> = {
      default: "bg-gray-900 text-white",
      secondary: "bg-gray-200 text-gray-900",
      destructive: "bg-red-100 text-red-900",
      outline: "border border-gray-300 text-gray-900 bg-white",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
