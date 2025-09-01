"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/utils";

interface AnimatedJiraPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  onResize?: () => void;
  onToggleCollapse?: () => void;
  direction?: "left" | "right";
  isResizing?: boolean;
  isCollapsed?: boolean;
  width: number;
}

const AnimatedJiraPanel = React.forwardRef<
  HTMLDivElement,
  AnimatedJiraPanelProps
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
      width,
    },
    ref
  ) => {
    // Only pass allowed props to motion.div
    const motionDivProps = {
      ref,
      className: cn("relative h-full overflow-hidden", className),
      animate: {
        width: width,
      },
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
        mass: 0.8,
      },
    };

    return (
      <motion.div
        {...motionDivProps}
        // Do not spread ...rest here, as it may contain incompatible HTML div props
      >
        {/* Content with fade animation */}
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: direction === "left" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === "left" ? -20 : 20 }}
              transition={{
                duration: 0.2,
                ease: "easeInOut",
              }}
              className="h-full overflow-hidden"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed state with slide animation */}
        <AnimatePresence>
          {isCollapsed && (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.2,
                ease: "easeInOut",
              }}
              className="h-full flex items-center justify-center bg-gray-50 border-r border-gray-200"
            >
              {/* {direction === "left" ? "SIDEBAR" : "ACTIVITY"} */}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated resize handle */}
        <motion.div
          className={cn(
            "absolute top-0 bottom-0 flex items-center justify-center group cursor-col-resize z-10",
            "transition-colors duration-200",
            direction === "left"
              ? "right-0 w-3 transform translate-x-1.5"
              : "left-0 w-3 transform -translate-x-1.5"
          )}
          whileHover={{ backgroundColor: "rgba(6, 115, 191, 0.1)" }}
          animate={{
            backgroundColor: isResizing
              ? "rgba(6, 115, 191, 0.2)"
              : "transparent",
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            if (onResize) onResize();
          }}
        >
          {/* Animated resize line */}
          <motion.div
            className="absolute w-0.5 h-full bg-gray-300"
            whileHover={{ backgroundColor: "rgba(6, 115, 191, 0.4)" }}
            animate={{
              backgroundColor: isResizing
                ? "rgba(6, 115, 191, 0.6)"
                : "#d1d5db",
              scaleY: isResizing ? 1.02 : 1,
            }}
            transition={{ duration: 0.2 }}
          />

          {/* Animated arrow button */}
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleCollapse) onToggleCollapse();
            }}
            className={cn(
              "relative z-10 w-6 h-6 bg-white border border-gray-300 rounded-sm",
              "flex items-center justify-center shadow-sm",
              "focus:outline-none focus:ring-1 focus:ring-primary/20"
            )}
            whileHover={{
              scale: 1.05,
              borderColor: "rgb(6, 115, 191)",
              backgroundColor: "rgba(6, 115, 191, 0.05)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              animate={{
                rotate:
                  direction === "left"
                    ? isCollapsed
                      ? 0
                      : 180
                    : isCollapsed
                    ? 180
                    : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
            >
              {direction === "left" ? (
                <ChevronRight size={12} />
              ) : (
                <ChevronLeft size={12} />
              )}
            </motion.div>
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }
);
AnimatedJiraPanel.displayName = "AnimatedJiraPanel";

export { AnimatedJiraPanel };
