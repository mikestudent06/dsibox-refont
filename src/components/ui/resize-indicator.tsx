"use client";

import type * as React from "react";
import { cn } from "@/lib/utils/utils";

interface ResizeIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  isActive: boolean;
}

export function ResizeIndicator({
  isActive,
  className,
  ...props
}: ResizeIndicatorProps) {
  if (!isActive) return null;

  return (
    <div className={cn("resize-indicator", className)} {...props}>
      <div className="resize-indicator-text">Redimensionnement...</div>
    </div>
  );
}
