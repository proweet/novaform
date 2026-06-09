"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";


export default function ContactSection() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Contact</p>
          <h2 className="font-serif text-[clamp(28px,3.5vw,36px)] text-text leading-[1.15]">
            Start the conversation.
          </h2>
          <p className="text-base text-muted mt-4 leading-relaxed max-w-[460px]">
            Whether you need a single prototype or production at scale,
            our engineering team is ready to discuss your requirements.
          </p>
          <div className="mt-8 space-y-3">
            <p className="text-sm text-muted">
              <span className="text-text font-medium">Phone</span> +1 (555) 234-5678
            </p>
            <p className="text-sm text-muted">
              <span className="text-text font-medium">Email</span> info@novaform.com
            </p>
            <p className="text-sm text-muted">
              <span className="text-text font-medium">Address</span> 1420 Precision Drive, Portland, OR 97201
            </p>
          </div>
          <div className="mt-8">
            <Button href="/contact">Get In Touch</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/contact.png"
              alt="NovaForm Precision headquarters at dusk"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
