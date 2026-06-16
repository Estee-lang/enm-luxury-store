import React from "react";
import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      type="checkbox"
      ref={ref}
      className={cn(
        "w-4 h-4 border border-gray-300 rounded-none bg-white text-gray-900 cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900",
        className
      )}
      {...props}
    />
  );
});
Checkbox.displayName = "Checkbox";
