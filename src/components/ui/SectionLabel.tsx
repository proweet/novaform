"use client";

import { motion } from "framer-motion";
import { animation } from "@/lib/constants";

interface SectionLabelProps { number: string; }

export default function SectionLabel({ number }: SectionLabelProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: animation.duration.slow }}
      className="inline-block text-[10px] font-medium tracking-[0.18em] text-accent uppercase mb-4"
    >
      ({number})
    </motion.span>
  );
}
