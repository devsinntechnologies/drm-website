"use client";

import React, { useRef } from "react";
import Image from "next/image";

export type ProductScreenProps = {
  src: string;
  alt: string;
  /** Browser chrome label — only used when variant is "browser" */
  title?: string;
  className?: string;
  priority?: boolean;
  /** Serve a pre-optimized file as-is (keeps UI text in product shots crisp). */
  unoptimized?: boolean;
  fit?: "cover" | "contain";
  /**
   * showcase — product / POS hardware, clean stage (hero)
   * browser — app window frame for dashboard screenshots
   */
  variant?: "showcase" | "browser";
  /** Intrinsic size of the source file (showcase variant). */
  width?: number;
  height?: number;
  /** Must be listed in images.qualities in next.config.ts. */
  quality?: number;
  sizes?: string;
};

export default function ProductScreen({
  src,
  alt,
  title = "DigiNizam POS",
  className = "",
  priority = false,
  unoptimized = false,
  fit = "contain",
  variant = "showcase",
  width = 1200,
  height = 1200,
  quality,
  sizes = "(max-width: 1024px) 100vw, 560px",
}: ProductScreenProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const fitClass = fit === "cover" ? "object-cover object-top" : "object-contain object-center";

  if (variant === "browser") {
    return (
      <div className={`w-full ${className}`}>
        <div className="browser-window-shot overflow-hidden rounded-xl border border-white/10 bg-[#0c1a30]">
          <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.03]">
            <div className="flex gap-1.5 shrink-0" aria-hidden>
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <span className="text-[11px] font-medium text-white/45 truncate">{title}</span>
          </div>
          <div className="relative aspect-[16/10] bg-[#08162D]">
            <button type="button" className="screenshot-trigger absolute inset-0" aria-label={`View full screen: ${alt}`} onClick={() => { if (!dialog.current?.open) dialog.current?.showModal(); }}>
              <Image
                src={src}
                alt={alt}
                fill
                className={fitClass}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                quality={quality ?? 90}
                sizes={sizes}
              />
            </button>
          </div>
        </div>
        <dialog ref={dialog} className="screenshot-lightbox" aria-label={`Full screen screenshot: ${alt}`}>
          <div className="screenshot-lightbox-bar">
            <p>{alt}</p>
            <div className="screenshot-lightbox-actions">
              <button type="button" className="screenshot-lightbox-action" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </div>
          <div className="screenshot-lightbox-viewport">
            <Image src={src} alt={alt} width={width} height={height} quality={quality ?? 90} sizes="96vw" className="screenshot-lightbox-image" loading="lazy" />
          </div>
        </dialog>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${className}`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] h-[70%] rounded-full bg-primary/20 blur-[72px] pointer-events-none" />

      <div className="hero-image-float relative w-full min-h-[240px] sm:min-h-[320px] lg:min-h-[400px]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`w-full h-auto ${fitClass} drop-shadow-[0_20px_48px_rgba(0,0,0,0.4)]`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          unoptimized={unoptimized}
          quality={quality ?? 90}
          sizes={sizes}
        />
      </div>
    </div>
  );
}
