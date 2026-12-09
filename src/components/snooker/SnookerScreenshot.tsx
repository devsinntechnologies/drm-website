"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { snookerScreens, type ScreenSpec, type SnookerScreenId } from "@/lib/snooker-media";
import styles from "./snooker.module.css";

export default function SnookerScreenshot({ screen, eager = false, compact = false, responsive = false, floating = false, size }: {
  screen: SnookerScreenId; eager?: boolean; compact?: boolean; responsive?: boolean; floating?: boolean; size?: "standard" | "large";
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
  const openImage = () => {
    setZoomed(false);
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const mainImage = <button type="button" className={`screenshot-trigger ${styles.screenshotTrigger}`} onClick={openImage} aria-label={`View full screen: ${spec.alt}`}>
    <Image src={`/snooker/${originalFile}.png`} alt={spec.alt} width={width} height={height}
      quality={90} sizes={imageSizes}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className="h-auto w-full" />
  </button>;

  return (
    <figure data-no-tilt className={figureClass}>
      <div className={`${styles.screen} browser-window-shot`}>
        <div className={styles.browserToolbar} aria-hidden="true">
          <div className={styles.browserDots}><span /><span /><span /></div>
          <span>DigiNizam POS</span>
        </div>
        <div className={`${styles.screenContent} ${floating ? "hero-image-float" : ""}`}>
        {responsive ? <>
          <div className={desktopImageClass} data-image-reveal="">
            <div className={styles.revealImage} data-reveal-image="">{mainImage}</div>
          </div>
          {mobileImages.length > 0 && <div className={styles.responsiveMobileCrops}>
            {mobileImages.map((image, index) => <div key={`${image.file}-${index}`} className={`${styles.responsiveMobileCrop} ${styles.imageRevealFrame}`} data-image-reveal="">
              <div className={styles.revealImage} data-reveal-image="">
                <button type="button" className={`screenshot-trigger ${styles.screenshotTrigger}`} onClick={openImage} aria-label={`View full screen: ${image.alt}`}>
                  <Image src={`/snooker/${image.file}.webp`} alt={image.alt} width={image.width} height={image.height}
                    unoptimized sizes="(max-width: 639px) calc(100vw - 64px), 400px" loading="lazy" className="h-auto w-full" />
                </button>
              </div>
              <p>{image.alt}</p>
            </div>)}
          </div>}
        </> : mainImage}
        </div>
      </div>
      <figcaption className={styles.caption}>
        {!compact && <span>{spec.caption}</span>}
        <button type="button" onClick={() => { setZoomed(false); dialog.current?.showModal(); }} className={styles.enlarge}>
          View full screen<span className="sr-only">: {screen}</span>
        </button>
      </figcaption>
      <dialog ref={dialog} className={`${styles.imageDialog} screenshot-lightbox`} aria-label={`Full screen screenshot: ${screen}`}>
        <div className={`${styles.dialogBar} screenshot-lightbox-bar`}>
          <p>{spec.caption}</p>
          <div className={`${styles.dialogActions} screenshot-lightbox-actions`}>
            <button type="button" onClick={() => setZoomed(value => !value)} className={`${styles.dialogClose} screenshot-lightbox-action`} aria-label={zoomed ? "Fit screenshot to screen" : "View screenshot at original size"}>
              {zoomed ? "Fit to screen" : "Actual size"}
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className={`${styles.dialogClose} screenshot-lightbox-action`} aria-label="Close full screen screenshot">Close</button>
          </div>
        </div>
        <div className={`${styles.imageViewport} screenshot-lightbox-viewport`}>
          <Image src={`/snooker/${originalFile}.png`} alt={spec.alt} width={width} height={height}
            quality={90} sizes={zoomed ? `${width}px` : "96vw"} loading="lazy" className={`${styles.fullImage} screenshot-lightbox-image ${zoomed ? styles.zoomedImage : ""}`} />
        </div>
      </dialog>
    </figure>
  );
}
