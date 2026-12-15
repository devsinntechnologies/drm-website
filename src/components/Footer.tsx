"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/common/Logo";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const socialClass =
  "w-10 h-10 rounded-xl bg-surface border border-surface-border flex items-center justify-center text-muted hover:text-primary-foreground hover:bg-primary hover:border-primary transition-all shadow-sm";

const linkClass = "hover:text-interaction transition-colors";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Ad landing pages (/lp/*) keep only the legal links ad platforms require.
  if (pathname.startsWith("/lp/")) {
    return (
      <footer className="bg-surface text-muted border-t border-surface-border py-6 text-xs">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {currentYear} DigiNizam · Lahore, Pakistan</p>
          <nav className="flex gap-5">
            <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
            <Link href="/contact" className={linkClass}>Contact</Link>
          </nav>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-surface text-foreground pt-10 pb-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(92%,72rem)] h-px bg-gradient-to-r from-transparent via-surface-border/70 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 relative z-10">
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block mb-4">
            <Logo className="h-9 w-auto" />
          </Link>
          <p className="text-sm text-foreground/75 leading-relaxed mb-5 max-w-sm">
            DigiNizam helps businesses run retail, inventory, and operations with one connected platform—so you can focus on growth.
          </p>
          <div className="flex items-center space-x-2.5">
            <a href="https://www.facebook.com/diginizamofficial" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="DigiNizam on Facebook">
              <FaFacebookF size={15} />
            </a>
            <a href="https://www.instagram.com/digi_nizam/" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="DigiNizam on Instagram">
              <FaInstagram size={15} />
            </a>
            <a href="https://x.com/rmsdevsinn" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="DigiNizam on X">
              <FaTwitter size={15} />
            </a>
            <a href="https://www.linkedin.com/company/diginizam-devsinn/" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="DigiNizam on LinkedIn">
              <FaLinkedinIn size={15} />
            </a>
            <a href="https://www.youtube.com/@DigiNizam" target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="DigiNizam on YouTube">
              <FaYoutube size={15} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-foreground text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-foreground/75 font-medium">
            <li>
              <Link href="/products/restaurant" className={linkClass}>
                Restaurant management software
              </Link>
            </li>
            <li>
              <Link href="/features" className={linkClass}>
                POS and inventory management features
              </Link>
            </li>
            <li>
              <Link href="/industries" className={linkClass}>
                Industry solutions
              </Link>
            </li>
            <li>
              <Link href="/pricing" className={linkClass}>
                POS software pricing
              </Link>
            </li>
            <li>
              <Link href="/blog" className={linkClass}>
                POS and inventory guides
              </Link>
            </li>
            <li>
              <Link href="/demo" className={linkClass}>
                Book a demo
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-foreground text-sm font-semibold uppercase tracking-wider mb-4">Services</h3>
          <ul className="space-y-2.5 text-sm text-foreground/75 font-medium">
            <li>
              <Link href="/services/software-solution" className={linkClass}>
                Software Solution
              </Link>
            </li>
            <li>
              <Link href="/services/web-development" className={linkClass}>
                Web Development
              </Link>
            </li>
            <li>
              <Link href="/services/hr-digitalization" className={linkClass}>
                HR Digitalization
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkClass}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-6 mt-8 text-sm text-foreground/75 font-medium relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[72rem] h-px bg-gradient-to-r from-transparent via-surface-border/60 to-transparent" />
        <div>&copy; {currentYear} DigiNizam. All rights reserved.</div>
      </div>
    </footer>
  );
}
