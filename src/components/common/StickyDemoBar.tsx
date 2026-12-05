"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Button from "@/components/ui/Button";
import { demoHref, whatsappUrl, type LeadType } from "@/lib/contact";

const HIDDEN_ON = ["/demo", "/thank-you", "/contact/thank-you"];

/**
 * Bottom bar with the two actions that matter for ad traffic: book a demo or
 * WhatsApp. Appears after the hero. While it is visible, body[data-sticky-bar]
 * lifts the floating WhatsApp/contact buttons so they don't cover it.
 */
export default function StickyDemoBar({
  type = "other",
  title = "Ready to modernize your POS?",
  subtitle = "Free demo · No commitment · Setup guidance included",
}: {
  type?: LeadType;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = HIDDEN_ON.includes(pathname);

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  const show = visible && !hidden;

  useEffect(() => {
    if (show) document.body.dataset.stickyBar = "1";
    else delete document.body.dataset.stickyBar;
    return () => {
      delete document.body.dataset.stickyBar;
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-0 inset-x-0 z-[90] px-4 pb-4 pointer-events-none"
        >
          <div className="max-w-3xl mx-auto pointer-events-auto rounded-2xl border border-surface-border bg-surface/95 backdrop-blur-md shadow-[0_20px_50px_-20px_rgba(8,22,45,0.35)] px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted">{subtitle}</p>
            </div>
            <div className="flex w-full sm:w-auto items-center gap-2 shrink-0">
              <Button href={demoHref(type)} variant="primary" size="md" className="flex-1 sm:flex-none !px-4 whitespace-nowrap">
                Book free demo
              </Button>
              <Button href={whatsappUrl(type)} variant="secondary" size="md" className="flex-1 sm:flex-none !px-4 whitespace-nowrap" data-track="sticky-bar">
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                WhatsApp
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
