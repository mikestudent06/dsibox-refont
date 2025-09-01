"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/utils";

interface AnimatedResizeIndicatorProps {
  isActive: boolean;
  className?: string;
}

export function AnimatedResizeIndicator({
  isActive,
  className,
}: AnimatedResizeIndicatorProps) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "fixed inset-0 bg-black/5 pointer-events-none z-50",
            className
          )}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.1,
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-lg shadow-lg border"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{
                duration: 0.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-medium text-gray-700">
                Redimensionnement...
              </span>
              <div className="w-2 h-2 bg-primary rounded-full" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
