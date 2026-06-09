"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { site } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative w-full h-screen max-h-[900px] overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="CNC precision machining factory floor with aerospace titanium part"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-white" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p variants={item} className="text-xs uppercase tracking-[0.22em] text-accent mb-6">
          {site.tagline}
        </motion.p>
        <motion.h1 variants={item} className="font-serif text-[clamp(36px,5.5vw,52px)] text-white leading-[1.08] max-w-[720px]">
          Precision That Defines The Future.
        </motion.h1>
        <motion.p variants={item} className="text-base text-white/75 max-w-[500px] mt-4 mb-8">
          From aerospace turbine blades to medical implants — every micron matters.
        </motion.p>
        <motion.div variants={item} className="flex flex-col items-center gap-4">
          <Button href="/capabilities">Explore Our Capabilities</Button>
          <span className="text-xs text-white/45">{site.stats[0].value} Years of Precision</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
