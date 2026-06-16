import React from "react";

export const Skeleton = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 animate-pulse rounded-none ${className || ""}`}
    {...props}
  />
);

Skeleton.displayName = "Skeleton";
