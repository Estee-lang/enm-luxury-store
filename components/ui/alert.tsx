import React from "react";
import { cn } from "@/lib/utils";

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "destructive";
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants: Record<string, string> = {
      default: "bg-blue-50 border border-blue-200 text-blue-900",
      success: "bg-green-50 border border-green-200 text-green-900",
      warning: "bg-yellow-50 border border-yellow-200 text-yellow-900",
      destructive: "bg-red-50 border border-red-200 text-red-900",
    };

    return (
      <div
        ref={ref}
        className={cn("p-4 rounded-none", variants[variant], className)}
        {...props}
      />
    );
  }
);
Alert.displayName = "Alert";

export const AlertTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h5 className={cn("font-semibold mb-1", className)} {...props} />
);
AlertTitle.displayName = "AlertTitle";

export const AlertDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("text-sm", className)} {...props} />
);
AlertDescription.displayName = "AlertDescription";
