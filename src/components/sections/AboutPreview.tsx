"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";


export default function AboutPreview() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/about.png"
              alt="NovaForm engineering team in clean manufacturing facility"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Who We Are</p>
          <h2 className="font-serif text-[clamp(28px,3.5vw,36px)] text-text leading-[1.15]">
            Engineering precision since 1998.
          </h2>
          <p className="text-base text-muted mt-4 leading-relaxed">
            NovaForm Precision manufactures the components that power aerospace
            innovation and save lives in operating rooms. With 50+ CNC machines
            and AS9100 certification, we deliver tolerances measured in microns
            — because when failure isn&apos;t an option, precision is everything.
          </p>
          <div className="mt-8">
            <Button href="/about" variant="ghost">Learn More About Us</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
