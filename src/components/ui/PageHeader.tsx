"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="pt-32 pb-16 md:pt-40 md:pb-20 max-w-[1400px] mx-auto px-6"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">NovaForm Precision</p>
      <h1 className="font-serif text-[clamp(32px,4.5vw,44px)] leading-[1.12] text-text">
        {title}
      </h1>
      <p className="text-base text-muted max-w-[600px] mt-4">{subtitle}</p>
      <div className="w-16 h-px bg-accent/40 mt-8" />
    </motion.section>
  );
}
