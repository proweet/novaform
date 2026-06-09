"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/lib/constants";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-line">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-lg font-semibold text-text tracking-tight">
          NovaForm
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {site.nav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => "children" in item && setActiveDropdown(item.label)}
              onMouseLeave={() => "children" in item && setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm text-muted hover:text-text transition-colors duration-200 rounded"
              >
                {item.label}
                {"children" in item && (
                  <svg width="10" height="6" fill="none" viewBox="0 0 10 6" className="opacity-50">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </Link>
              {"children" in item && activeDropdown === item.label && (
                <div className="absolute top-full left-0 mt-1 min-w-[200px] bg-surface border border-line rounded-lg py-2 shadow-2xl">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-muted hover:text-text hover:bg-bg transition-colors duration-150"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-text"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-px bg-text"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-text"
          />
        </button>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-line bg-surface overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {site.nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-muted hover:text-text transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
