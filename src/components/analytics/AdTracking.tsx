"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  captureAttribution,
  trackContactClick,
  trackMetaPageView,
  type ContactChannel,
} from "@/lib/tracking";

function channelFor(href: string): ContactChannel | null {
  if (/^tel:/i.test(href)) return "phone";
  if (/^(https?:\/\/(wa\.me|api\.whatsapp\.com)\/|whatsapp:)/i.test(href)) return "whatsapp";
  return null;
}

/**
 * Site-wide tracking with no markup:
 * - stores the ad click (utm / gclid / fbclid) on the landing page,
 * - counts every WhatsApp and phone link tap, wherever the link is,
 * - sends Meta page views on client-side navigation.
 *
 * A link can name its position with data-track="hero" etc.; otherwise its
 * aria-label or text is used.
 */
export default function AdTracking() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const channel = channelFor(link.getAttribute("href") || "");
      if (!channel) return;
      const placement =
        link.dataset.track ||
        link.getAttribute("aria-label") ||
        (link.textContent || "").trim().slice(0, 40) ||
        "link";
      trackContactClick(channel, placement);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    const previous = lastPath.current;
    lastPath.current = pathname;
    // The first page view is sent by the pixel base code itself.
    if (previous !== null && previous !== pathname) trackMetaPageView();
  }, [pathname]);

  return null;
}
