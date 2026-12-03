"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { snookerScreens, type ScreenSpec, type SnookerScreenId } from "@/lib/snooker-media";
import styles from "./snooker.module.css";

export default function SnookerScreenshot({ screen, eager = false, compact = false }: {
  screen: SnookerScreenId; eager?: boolean; compact?: boolean;
}) {
  const spec: ScreenSpec = snookerScreens[screen];
  const originalFile = spec.fullFile ?? spec.file;
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const width = spec.fullWidth ?? spec.width;
  const height = spec.fullHeight ?? spec.height;

  return (
    <figure data-no-tilt className={styles.figure}>
      <div className={styles.screen}>
        <Image src={`/snooker/${originalFile}.png`} alt={spec.alt} width={width} height={height}
          unoptimized sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 90vw, 1100px"
          loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className="h-auto w-full" />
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
