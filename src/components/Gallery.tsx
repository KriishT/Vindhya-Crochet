/* Placeholder gallery swatches with pastel gradient fills and decorative SVG motifs.
   In production, swap .gallery-swatch for <Image> from "next/image". */

const swatches = [
  {
    gradient: "linear-gradient(145deg, #fde0e8 0%, #f4b8c6 100%)",
    label: "Amigurumi collection",
    motif: (
      /* bunny ears peek */
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <ellipse cx="18" cy="26" rx="7" ry="13" fill="#FFF8F8" opacity="0.8" />
        <ellipse cx="34" cy="26" rx="7" ry="13" fill="#FFF8F8" opacity="0.8" />
        <ellipse cx="18" cy="26" rx="4"  ry="8"  fill="#F9C4D0" opacity="0.7" />
        <ellipse cx="34" cy="26" rx="4"  ry="8"  fill="#F9C4D0" opacity="0.7" />
      </svg>
    ),
  },
  {
    gradient: "linear-gradient(145deg, #fdd5df 0%, #f4a7b5 100%)",
    label: "Beanies & hats",
    motif: (
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="10" r="8" fill="#E8748A" opacity="0.7" />
        <path d="M8 38 Q9 20 26 16 Q43 20 44 38Z" fill="#FFF8F8" opacity="0.75" />
        <rect x="5" y="37" width="42" height="9" rx="4.5" fill="#5C2D3A" opacity="0.5" />
      </svg>
    ),
  },
  {
    gradient: "linear-gradient(145deg, #f9c4d0 0%, #e8748a 100%)",
    label: "Cosy accessories",
    motif: (
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <path d="M26 44 C26 40 14 34 14 24 C14 16 26 14 26 24 C26 14 38 16 38 24 C38 34 26 40 26 44Z" fill="#FFF8F8" opacity="0.8" />
      </svg>
    ),
  },
  {
    gradient: "linear-gradient(145deg, #feecf0 0%, #f4b8c6 100%)",
    label: "Baby blankets",
    motif: (
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <rect x="6" y="10" width="40" height="32" rx="6" fill="#FFF8F8" opacity="0.75" />
        {[14, 22, 30, 38].map((x) =>
          [18, 28].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#F4A7B5" opacity="0.65" />
          ))
        )}
      </svg>
    ),
  },
  {
    gradient: "linear-gradient(145deg, #f4b8c6 0%, #e8748a 100%)",
    label: "Nursery decor",
    motif: (
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <path d="M26 44l-1.45-1.32C17 36 10 31 10 23.5 10 18 14.42 14 19.5 14c2.74 0 5.41 1.31 6.5 3.09C27.09 15.31 29.76 14 32.5 14 37.58 14 42 18 42 23.5c0 7.5-7 12.5-15.55 20.2L26 44z" fill="#FFF8F8" opacity="0.9" />
      </svg>
    ),
  },
  {
    gradient: "linear-gradient(145deg, #5c2d3a 0%, #9b4a5a 100%)",
    label: "Custom orders",
    motif: (
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <path d="M26 6l3.8 11.7H42l-9.9 7.2 3.8 11.7L26 29.4l-9.9 7.2 3.8-11.7L10 17.7h12.2L26 6z" fill="#F4A7B5" opacity="0.9" />
      </svg>
    ),
  },
];

export default function Gallery() {
  return (
    <section className="section" id="gallery" aria-label="Gallery">
      <div className="container">
        <div className="section-eyebrow">
          <div className="divider-row" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8748A">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="section-tag">Gallery</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8748A">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <h2 className="section-title">A peek into the shop</h2>
        <p className="section-sub">
          Hover to feel the love tucked into each piece — all crocheted from home,
          one stitch at a time.
        </p>

        <div className="gallery-grid" role="list">
          {swatches.map((s, i) => (
            <div
              key={i}
              className="gallery-item"
              role="listitem"
              aria-label={s.label}
            >
              <div
                className="gallery-swatch"
                style={{ background: s.gradient }}
              >
                {s.motif}
              </div>
              <div className="gallery-overlay" aria-hidden="true">
                {/* Small heart */}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" opacity="0.9">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <p className="gallery-overlay-text">Made with love</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
