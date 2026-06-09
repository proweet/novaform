"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";

import { site } from "@/lib/constants";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Engineering precision since 1998."
        subtitle="From a small tool shop in Portland to a premier precision manufacturer serving aerospace and medical industries worldwide."
      />

      <section className="max-w-[1400px] mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/about.png"
                alt="NovaForm engineering team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div>
              <h2 className="font-serif text-2xl text-text mb-3">Our Story</h2>
              <p className="text-sm text-muted leading-relaxed">
                Founded in 1998, NovaForm began as a three-person tool shop serving
                Portland&apos;s growing manufacturing sector. Over 25 years, we&apos;ve grown
                into a 200-person operation with 50+ CNC machines across 85,000 square
                feet of climate-controlled manufacturing space.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-text mb-3">Our Philosophy</h2>
              <p className="text-sm text-muted leading-relaxed">
                Every part we ship carries our name. That&apos;s not marketing — it&apos;s
                accountability. From raw material sourcing to final CMM inspection,
                our quality systems track every component through its entire lifecycle.
                When your part flies at 35,000 feet or sits inside a human body,
                there is no acceptable failure rate.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-text mb-3">Certifications</h2>
              <ul className="text-sm text-muted space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  AS9100 Rev D — Aerospace Quality Management
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  ISO 9001:2015 — Quality Management Systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  ISO 13485 — Medical Device Manufacturing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  ITAR Registered — International Traffic in Arms
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
