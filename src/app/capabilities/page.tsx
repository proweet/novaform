"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";


const sections = [
  {
    id: "cnc",
    title: "CNC Machining",
    subtitle: "5-axis precision across aerospace-grade materials",
    body: "Our fleet of 50+ CNC machines includes 5-axis mills, Swiss-style lathes, and multi-tasking turn-mill centers. We machine titanium, Inconel, aluminum, stainless steel, and engineered plastics. Tolerances to ±0.005mm with full in-process probing and tool monitoring. Every job is programmed offline in hyperMILL or Mastercam for collision-free, optimized toolpaths before the first chip is cut.",
    image: "/images/cnc.png",
    specs: ["5-axis simultaneous machining", "±0.005mm tolerances", "Titanium, Inconel, aluminum, stainless", "Offline programming & simulation"],
  },
  {
    id: "fabrication",
    title: "Metal Fabrication",
    subtitle: "Robotic welding, laser cutting, and precision forming",
    body: "Our fabrication division combines robotic welding cells with fiber laser cutting and CNC press brakes. We produce complex welded assemblies, precision sheet metal enclosures, and structural components. All welds are certified to AWS D17.1 for aerospace and ASME Section IX for pressure applications.",
    image: "/images/welding.png",
    specs: ["Robotic TIG & MIG welding", "Fiber laser cutting to 25mm", "CNC press brake forming", "AWS D17.1 / ASME IX certified"],
  },
  {
    id: "quality",
    title: "Quality Systems",
    subtitle: "Every part measured. Every lot traceable.",
    body: "Quality isn't a department — it's integrated into every process step. Our metrology lab features Zeiss CMMs, Keyence laser scanners, and full material testing capabilities. We maintain complete digital traceability from raw material certification to final inspection — every part can be traced to its specific machine, operator, and material lot.",
    image: "/images/quality.png",
    specs: ["Zeiss CMM inspection", "Keyence 3D laser scanning", "Full material traceability", "SPC & real-time monitoring"],
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        title="Three disciplines. One standard."
        subtitle="From raw stock to finished component — every capability under one roof, governed by one quality system."
      />

      <div className="max-w-[1400px] mx-auto px-6 pb-24 space-y-24">
        {sections.map((s, i) => (
          <motion.section
            key={s.id}
            id={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] as const }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center scroll-mt-24"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/30 to-transparent" />
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="font-serif text-[clamp(24px,3vw,30px)] text-text leading-[1.15] mb-2">{s.title}</h2>
              <p className="text-sm text-accent/70 mb-4">{s.subtitle}</p>
              <p className="text-sm text-muted leading-relaxed mb-5">{s.body}</p>
              <div className="grid grid-cols-2 gap-2">
                {s.specs.map((spec) => (
                  <div key={spec} className="text-xs text-muted flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-accent/40 flex-shrink-0" />
                    {spec}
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
