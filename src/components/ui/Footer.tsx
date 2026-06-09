import Link from "next/link";
import { site } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="max-w-[1400px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link href="/" className="font-serif text-lg font-semibold text-text">
            NovaForm
          </Link>
          <p className="text-sm text-muted mt-3 max-w-[360px]">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted mb-4">Pages</p>
          <div className="flex flex-col gap-2">
            {site.nav.map((item) => (
              <Link key={item.label} href={item.href} className="text-sm text-muted hover:text-text transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted mb-4">Contact</p>
          <p className="text-sm text-muted">+1 (555) 234-5678</p>
          <p className="text-sm text-muted mt-1">info@novaform.com</p>
          <p className="text-sm text-muted mt-4">1420 Precision Drive<br/>Portland, OR 97201</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="max-w-[1400px] mx-auto px-6 py-4 text-xs text-muted flex justify-between">
          <span>&copy; {new Date().getFullYear()} NovaForm Precision. All rights reserved.</span>
          <span>ISO 9001 &middot; AS9100 Certified</span>
        </div>
      </div>
    </footer>
  );
}
