"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

type GalleryItem = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const images = useMemo(() => items.filter((item) => item.type === "image"), [items]);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const activeIndex = images.findIndex((item) => item.src === activeSrc);

  const move = useCallback((direction: number) => {
    if (activeIndex < 0) return;
    setActiveSrc(images[(activeIndex + direction + images.length) % images.length].src);
  }, [activeIndex, images]);

  useEffect(() => {
    if (!activeSrc) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveSrc(null);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeSrc, move]);

  const activeImage = activeIndex >= 0 ? images[activeIndex] : null;

  return <>
    <div className="recent-photo-grid photo-gallery">
      {items.map((item,index) => <figure key={item.src} className={`recent-photo recent-photo-${index+1}${item.type === "video" ? " gallery-video" : " gallery-image"}`}>
        {item.type === "video"
          ? <video src={item.src} poster={item.poster} autoPlay muted loop playsInline preload="metadata" aria-label={item.alt}/>
          : <button type="button" onClick={() => setActiveSrc(item.src)} aria-label={`View ${item.alt} full screen`}><img src={item.src} alt={item.alt} loading="lazy"/></button>}
      </figure>)}
    </div>
    {activeImage && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Full-screen gallery" onClick={() => setActiveSrc(null)}>
      <button className="lightbox-close" type="button" onClick={() => setActiveSrc(null)} aria-label="Close full-screen view"><X/></button>
      <button className="lightbox-prev" type="button" onClick={(event) => { event.stopPropagation(); move(-1); }} aria-label="Previous picture"><ChevronLeft/></button>
      <img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()}/>
      <button className="lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); move(1); }} aria-label="Next picture"><ChevronRight/></button>
      <p>{String(activeIndex + 1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</p>
    </div>}
  </>;
}
