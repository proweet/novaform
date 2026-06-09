"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";


const industries = [
  {
    title: "Aerospace",
    description: "Jet engine components, structural airframe parts, landing gear assemblies. Certified to AS9100 Rev D.",
    image: "/images/aerospace.png",
  },
  {
    title: "Medical",
    description: "Surgical implants, orthopedic devices, dental prosthetics. ISO 13485 compliant manufacturing environment.",
    image: "/images/medical.png",
  },
];

export default function Industries() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Industries Served</p>
        <h2 className="font-serif text-[clamp(28px,3.5vw,36px)] text-text leading-[1.15]">
          Where failure is not an option.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const }}
            className="group"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-5">
              <Image
                src={ind.image}
                alt={ind.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            </div>
            <h3 className="font-serif text-xl text-text">{ind.title}</h3>
            <p className="text-sm text-muted mt-2 leading-relaxed max-w-[480px]">{ind.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link href="/industries" className="text-xs text-accent hover:underline underline-offset-4">
          View all industries →
        </Link>
      </div>
    </section>
  );
}
