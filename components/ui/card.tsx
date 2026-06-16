import React from "react";
import { cn } from "@/lib/utils";

export const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
  return <div className={cn("bg-white border border-gray-200 rounded-none shadow-sm overflow-hidden", className)}>{children}</div>;
};

export default Card;
