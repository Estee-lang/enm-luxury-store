import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full px-4 py-2 border border-gray-300 rounded-none bg-white text-gray-900 placeholder-gray-500 transition-colors focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";
