"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/utils";

interface JiraResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  onResize?: () => void;
  onToggleCollapse?: () => void;
  direction?: "left" | "right";
  isResizing?: boolean;
  isCollapsed?: boolean;
}

const JiraResizablePanel = React.forwardRef<
  HTMLDivElement,
  JiraResizablePanelProps
>(
  (
    {
      className,
      children,
      onResize,
      onToggleCollapse,
      direction = "left",
      isResizing,
      isCollapsed = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative h-full transition-width-smooth",
          isCollapsed ? "jira-collapsed-panel" : "",
          className
        )}
        {...props}
      >
        {/* Content - completely hidden when collapsed */}
        {!isCollapsed && (
          <div className="h-full overflow-hidden">{children}</div>
        )}

        {/* Collapsed state indicator - only shown when collapsed */}
        {isCollapsed && (
          <div className="h-full flex items-center justify-center bg-gray-50 border-r border-gray-200">
            <div className="writing-mode-vertical text-xs text-gray-400 font-medium tracking-wider">
              {direction === "left" ? "SIDEBAR" : "ACTIVITY"}
            </div>
          </div>
        )}

        {/* Resize handle with arrow */}
        <div
          className={cn(
            "absolute top-0 bottom-0 flex items-center justify-center group cursor-col-resize z-10",
            "hover:bg-primary/10 transition-colors",
            direction === "left"
              ? "right-0 w-3 transform translate-x-1.5"
              : "left-0 w-3 transform -translate-x-1.5",
            isResizing && "bg-primary/20"
          )}
          onMouseDown={(e) => {
            e.preventDefault();
            if (onResize) onResize();
          }}
        >
          {/* Resize line */}
          <div
            className={cn(
              "absolute w-0.5 h-full bg-gray-300 group-hover:bg-primary/40 transition-colors",
              isResizing && "bg-primary/60"
            )}
          />

          {/* Arrow button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleCollapse) onToggleCollapse();
            }}
            className={cn(
              "relative z-10 w-6 h-6 bg-white border border-gray-300 rounded-sm",
              "flex items-center justify-center shadow-sm",
              "hover:border-primary hover:bg-primary/5 transition-colors",
              "focus:outline-none focus:ring-1 focus:ring-primary/20"
            )}
          >
            {direction === "left" ? (
              isCollapsed ? (
                <ChevronRight size={12} />
              ) : (
                <ChevronLeft size={12} />
              )
            ) : isCollapsed ? (
              <ChevronLeft size={12} />
            ) : (
              <ChevronRight size={12} />
            )}
          </button>
        </div>
      </div>
    );
  }
);
JiraResizablePanel.displayName = "JiraResizablePanel";

export { JiraResizablePanel };
