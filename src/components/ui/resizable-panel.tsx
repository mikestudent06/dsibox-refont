"use client";

import * as React from "react";
import { cn } from "@/lib/utils/utils";

interface ResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  onResize?: () => void;
  direction?: "left" | "right";
  isResizing?: boolean;
}

const ResizablePanel = React.forwardRef<HTMLDivElement, ResizablePanelProps>(
  (
    { className, children, onResize, direction = "left", isResizing, ...props },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("resizable-panel", className)} {...props}>
        {children}
        <div
          className={cn(
            "resize-handle",
            direction === "left" ? "resize-handle-left" : "resize-handle-right",
            isResizing && "active"
          )}
          onMouseDown={(e) => {
            e.preventDefault();
            if (onResize) onResize();
          }}
        />
      </div>
    );
  }
);
ResizablePanel.displayName = "ResizablePanel";

export { ResizablePanel };
