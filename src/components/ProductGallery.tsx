"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  name: string;
  video?: string;
}

export default function ProductGallery({ images, name, video }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  function openLightbox(i: number) {
    setLightbox(i);
  }

  function closeLightbox() {
    setLightbox(null);
  }

  function prev(e: React.MouseEvent) {
    e.stopPropagation();
    setLightbox((n) => ((n ?? 0) - 1 + images.length) % images.length);
  }

  function next(e: React.MouseEvent) {
    e.stopPropagation();
    setLightbox((n) => ((n ?? 0) + 1) % images.length);
  }

  return (
    <>
      <div className="prod-gallery">
        {/* Main image */}
        <div
          className="prod-gallery-main"
          onClick={() => openLightbox(active)}
          role="button"
          tabIndex={0}
          aria-label="Open full-size image"
          onKeyDown={(e) => e.key === "Enter" && openLightbox(active)}
        >
          <Image
            src={images[active]}
            unoptimized={images[active].startsWith("https://")}
            alt={name}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ objectFit: "contain" }}
            priority
          />
          <span className="prod-gallery-zoom" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
            </svg>
          </span>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="prod-gallery-thumbs">
            {images.map((src, i) => (
              <button
                key={i}
                className={`prod-thumb${i === active ? " prod-thumb-active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={i === active}
              >
                <Image
                  src={src}
                  unoptimized={src.startsWith("https://")}
                  alt={`${name} — view ${i + 1}`}
                  fill
                  sizes="96px"
                  style={{ objectFit: "contain" }}
                />
              </button>
            ))}
          </div>
        )}

        {/* Making-of clip */}
        {video && (
          <div className="prod-gallery-video">
            <p className="prod-gallery-video-label">Watch it being made</p>
            <video
              src={video}
              poster={images[0]}
              controls
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={`${name} — making-of video`}
            />
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Full-size image viewer"
        >
          {/* Close */}
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
            ×
          </button>

          {/* Prev / Next */}
          {images.length > 1 && (
            <>
              <button className="lightbox-prev" onClick={prev} aria-label="Previous image">
                ‹
              </button>
              <button className="lightbox-next" onClick={next} aria-label="Next image">
                ›
              </button>
            </>
          )}

          {/* Image */}
          <div
            className="lightbox-img-wrap"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightbox]}
              unoptimized={images[lightbox].startsWith("https://")}
              alt={name}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
            />
          </div>

          {/* Dot indicators */}
          {images.length > 1 && (
            <div className="lightbox-dots" onClick={(e) => e.stopPropagation()}>
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`lightbox-dot${i === lightbox ? " lightbox-dot-active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
