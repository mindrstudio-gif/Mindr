"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  label: string;
  className?: string;
}

export default function ProgressBar({ value, label, className = "" }: ProgressBarProps) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={className}>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label={label}
        className="h-3 w-full overflow-hidden rounded-full border border-seam bg-surface"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-pulse-deep to-pulse"
          animate={{ width: `${clamped}%` }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
