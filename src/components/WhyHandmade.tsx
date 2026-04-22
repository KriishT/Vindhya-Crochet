const reasons = [
  {
    title: "Made with Love",
    text: "Every loop, every knot, every stitch is placed with intention. No machines — just patient hands and a happy heart.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#E8748A" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    title: "Custom Orders Welcome",
    text: "Want a different colour, size, or design? Just ask! I love making something perfectly tailored to your vision.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#E8748A" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: "100% Safe Materials",
    text: "I use only hypoallergenic, baby-safe yarn — soft on delicate skin, durable enough to be loved for years.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#E8748A" aria-hidden="true">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
      </svg>
    ),
  },
];

export default function WhyHandmade() {
  return (
    <section className="why section" id="why" aria-label="Why choose handmade?">
      <div className="container">
        <div className="section-eyebrow">
          <div className="divider-row" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 3 L13 10 L20 12 L13 14 L12 21 L11 14 L4 12 L11 10Z" />
            </svg>
            <span className="section-tag">Why handmade?</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 3 L13 10 L20 12 L13 14 L12 21 L11 14 L4 12 L11 10Z" />
            </svg>
          </div>
        </div>

        <h2 className="section-title">Crafted, not manufactured</h2>
        <p className="section-sub">
          There&rsquo;s something special about owning something made by hand — a
          warmth that factory floors simply can&rsquo;t replicate.
        </p>

        <div className="why-grid">
          {reasons.map((r) => (
            <div key={r.title} className="why-card">
              <div className="why-icon">{r.icon}</div>
              <h3 className="why-title">{r.title}</h3>
              <p className="why-text">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
