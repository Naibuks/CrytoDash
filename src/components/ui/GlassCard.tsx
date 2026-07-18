"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  hover = true,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`rounded-2xl border border-border bg-surface backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.24)] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
