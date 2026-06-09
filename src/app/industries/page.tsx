"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";


const industries = [
  {
    title: "Aerospace & Defense",
    description: "When components fly at 35,000 feet or travel beyond the atmosphere, every micron of tolerance matters. NovaForm is AS9100 Rev D certified and ITAR registered — trusted by tier-one aerospace manufacturers for turbine components, structural airframe parts, landing gear assemblies, and satellite hardware. Our climate-controlled facility and full material traceability meet the most stringent aerospace quality requirements.",
    image: "/images/aerospace.png",
    markets: ["Turbine engine components", "Structural airframe parts", "Landing gear assemblies", "Satellite & space hardware"],
  },
  {
    title: "Medical Device",
    description: "Surgical implants, orthopedic devices, and dental prosthetics demand absolute precision and biocompatible manufacturing environments. NovaForm's ISO 13485 certified clean manufacturing processes ensure every medical component meets FDA requirements for patient safety. From titanium spinal implants to cobalt-chrome knee components, we manufacture the parts that restore quality of life.",
    image: "/images/medical.png",
    markets: ["Orthopedic implants", "Spinal fixation devices", "Surgical instruments", "Dental prosthetics"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Industries where precision is non-negotiable."
        subtitle="We serve sectors where component failure has consequences measured in lives, not dollars."
      />

      <div className="max-w-[1400px] mx-auto px-6 pb-24 space-y-24">
        {industries.map((ind, i) => (
          <motion.section
            key={ind.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={ind.image}
                  alt={ind.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div>
              <h2 className="font-serif text-[clamp(24px,3vw,30px)] text-text leading-[1.15] mb-4">{ind.title}</h2>
              <p className="text-sm text-muted leading-relaxed mb-5">{ind.description}</p>
              <div className="grid grid-cols-2 gap-2">
                {ind.markets.map((m) => (
                  <div key={m} className="text-xs text-muted flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-accent/40 flex-shrink-0" />
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </>
  );
}
