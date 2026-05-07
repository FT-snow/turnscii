"use client";

import { motion } from "framer-motion";

type AnimatedTitleProps = {
  label: string;
  subtitle?: string;
};

export default function AnimatedTitle({ label, subtitle }: AnimatedTitleProps) {
  return (
    <div className="space-y-4">
      <motion.h1
        className="text-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {label}
      </motion.h1>
      {subtitle ? (
        <motion.p
          className="max-w-2xl text-[15px] sm:text-base text-[var(--text-1)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
