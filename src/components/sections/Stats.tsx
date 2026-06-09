"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/constants";

export default function Stats() {
  return (
    <section className="bg-dark text-white border-y border-dark">
      <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {site.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-center"
            >
              <p className="font-serif text-[clamp(28px,4vw,36px)] text-accent leading-none tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-white/50 mt-2 uppercase tracking-[0.1em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
