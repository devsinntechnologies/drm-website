"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { snookerScreens, type ScreenSpec, type SnookerScreenId } from "@/lib/snooker-media";
import styles from "./snooker.module.css";

export default function SnookerScreenshot({ screen, eager = false, compact = false, responsive = false, size }: {
  screen: SnookerScreenId; eager?: boolean; compact?: boolean; responsive?: boolean; size?: "standard" | "large";
}) {
  const spec: ScreenSpec = snookerScreens[screen];
  const originalFile = spec.fullFile ?? spec.file;
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const width = spec.fullWidth ?? spec.width;
  const height = spec.fullHeight ?? spec.height;
  const imageSizes = responsive
    ? "(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) 90vw, 1100px"
    : "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 90vw, 1100px";
  const mobileImages = responsive
    ? [...(spec.mobile ?? []), ...(spec.detail ? [spec.detail] : [])]
    : [];
  const sizeClass = size === "standard" ? styles.figureStandard : size === "large" ? styles.figureLarge : "";
  const desktopImageClass = [
    mobileImages.length > 0 ? styles.responsiveDesktopImage : "",
    responsive ? styles.imageRevealFrame : "",
  ].filter(Boolean).join(" ") || undefined;
  const figureClass = sizeClass ? `${styles.figure} ${sizeClass}` : styles.figure;
  const mainImage = <Image src={`/snooker/${originalFile}.png`} alt={spec.alt} width={width} height={height}
    unoptimized sizes={imageSizes}
    loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className="h-auto w-full" />;

  return (
    <figure data-no-tilt className={figureClass}>
      <div className={styles.screen}>
        {responsive ? <>
          <div className={desktopImageClass} data-image-reveal="">
            <div className={styles.revealImage} data-reveal-image="">{mainImage}</div>
          </div>
          {mobileImages.length > 0 && <div className={styles.responsiveMobileCrops}>
            {mobileImages.map((image, index) => <div key={`${image.file}-${index}`} className={`${styles.responsiveMobileCrop} ${styles.imageRevealFrame}`} data-image-reveal="">
              <div className={styles.revealImage} data-reveal-image="">
                <Image src={`/snooker/${image.file}.webp`} alt={image.alt} width={image.width} height={image.height}
                  unoptimized sizes="(max-width: 639px) calc(100vw - 64px), 400px" loading="lazy" className="h-auto w-full" />
              </div>
              <p>{image.alt}</p>
            </div>)}
          </div>}
        </> : mainImage}
      </div>
      <figcaption className={styles.caption}>
        {!compact && <span>{spec.caption}</span>}
        <button type="button" onClick={() => { setZoomed(false); dialog.current?.showModal(); }} className={styles.enlarge}>
          View full screen<span className="sr-only">: {screen}</span>
        </button>
      </figcaption>
      <dialog ref={dialog} className={styles.imageDialog} aria-label={`Full screen screenshot: ${screen}`}>
        <div className={styles.dialogBar}>
          <p>{spec.caption}</p>
          <div className={styles.dialogActions}>
            <button type="button" onClick={() => setZoomed(value => !value)} className={styles.dialogClose} aria-label={zoomed ? "Fit screenshot to screen" : "View screenshot at original size"}>
              {zoomed ? "Fit to screen" : "Actual size"}
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className={styles.dialogClose} aria-label="Close full screen screenshot">Close</button>
          </div>
        </div>
        <div className={styles.imageViewport}>
          <Image src={`/snooker/${originalFile}.png`} alt={spec.alt} width={width} height={height}
            unoptimized sizes={zoomed ? `${width}px` : "96vw"} className={`${styles.fullImage} ${zoomed ? styles.zoomedImage : ""}`} />
        </div>
      </dialog>
    </figure>
  );
}
