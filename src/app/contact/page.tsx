"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";


export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Start the conversation."
        subtitle="Whether you need a single prototype or production at scale, our engineering team is ready."
      />

      <section className="max-w-[1400px] mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted mb-2">Phone</p>
                <p className="text-lg text-text">+1 (555) 234-5678</p>
                <p className="text-xs text-muted mt-1">Monday–Friday, 7:00 AM–5:00 PM PST</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted mb-2">Email</p>
                <p className="text-lg text-text">info@novaform.com</p>
                <p className="text-xs text-muted mt-1">We respond within 4 hours</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted mb-2">Visit Us</p>
                <p className="text-lg text-text">1420 Precision Drive</p>
                <p className="text-base text-muted">Portland, OR 97201</p>
                <p className="text-xs text-muted mt-1">United States</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-6">
              <Image
                src="/images/contact.png"
                alt="NovaForm Precision headquarters"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <p className="text-xs text-muted text-center">
              NovaForm Precision Headquarters — Portland, Oregon
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
