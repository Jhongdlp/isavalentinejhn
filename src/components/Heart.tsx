"use client";

import { motion } from "framer-motion";

interface HeartProps {
  className?: string; // Additional classes for styling (e.g., positioning, sizing)
  animate?: boolean; // Whether to apply a floating animation
}

export function Heart({ className, animate = false }: HeartProps) {
  const heartVariants = {
    floating: {
      y: [0, -10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={animate ? heartVariants : {}}
      animate={animate ? "floating" : undefined}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="text-red-500 w-full h-full drop-shadow-sm"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </motion.div>
  );
}
