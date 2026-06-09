"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";


const capabilities = [
  {
    title: "CNC Machining",
    description: "5-axis precision machining of aerospace-grade titanium, aluminum, and stainless steel. Tolerances to ±0.005mm.",
    image: "/images/cnc.png",
    href: "/capabilities#cnc",
  },
  {
    title: "Metal Fabrication",
    description: "Robotic welding, laser cutting, and sheet metal forming for complex assemblies and structural components.",
    image: "/images/welding.png",
    href: "/capabilities#fabrication",
  },
  {
    title: "Quality Systems",
    description: "CMM inspection, laser scanning, and material testing. Every part traceable to its lot and machine.",
    image: "/images/quality.png",
    href: "/capabilities#quality",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function CapabilitiesGrid() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Capabilities</p>
          <h2 className="font-serif text-[clamp(28px,3.5vw,36px)] text-text leading-[1.15]">
            Three disciplines. One standard.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariant}
            >
              <Link href={cap.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-5">
                  <Image
                    src={cap.image}
                    alt={cap.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-xl text-text">{cap.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{cap.description}</p>
                <span className="inline-block mt-3 text-xs text-accent group-hover:translate-x-1 transition-transform duration-200">
                  Learn more →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
