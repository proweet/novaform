"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { animation } from "@/lib/constants";

interface ButtonProps {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex"
    >
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            variant === "primary"
              ? "inline-flex h-12 px-8 items-center justify-center rounded-full bg-accent text-white font-medium text-sm tracking-wide"
              : "inline-flex h-12 px-8 items-center justify-center rounded-full border border-line text-muted hover:text-text hover:border-accent/40 font-medium text-sm tracking-wide transition-colors duration-200"
          }
        >
          {children}
        </a>
      ) : (
        <Link
          href={href}
          className={
            variant === "primary"
              ? "inline-flex h-12 px-8 items-center justify-center rounded-full bg-accent text-white font-medium text-sm tracking-wide"
              : "inline-flex h-12 px-8 items-center justify-center rounded-full border border-line text-muted hover:text-text hover:border-accent/40 font-medium text-sm tracking-wide transition-colors duration-200"
          }
        >
          {children}
        </Link>
      )}
    </motion.div>
  );
}
