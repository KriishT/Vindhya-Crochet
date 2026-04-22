export default function About() {
  return (
    <section className="about section" id="about" aria-label="About Vindhya">
      <div className="container">
        {/* Section eyebrow */}
        <div className="section-eyebrow" aria-hidden="true">
          <div className="divider-row">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            <span className="section-tag">My Story</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
          </div>
        </div>

        <h2 className="section-title">A little about me</h2>

        <div className="about-card">
          {/* Floating yarn-ball accent */}
          <span className="about-accent" aria-hidden="true">
            <svg width="44" height="44" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22" cy="22" r="20" fill="#FFF8F8" stroke="#F4A7B5" strokeWidth="2" />
              <circle cx="22" cy="22" r="13" fill="#F4A7B5" opacity="0.55" />
              <path
                d="M9 22 Q22 9 35 22 Q22 35 9 22"
                stroke="#E8748A"
                strokeWidth="2"
                fill="none"
              />
              <path d="M11 16 Q22 22 33 16" stroke="#E8748A" strokeWidth="1.4" fill="none" />
              <path d="M11 28 Q22 22 33 28" stroke="#E8748A" strokeWidth="1.4" fill="none" />
            </svg>
          </span>

          <p className="about-text">
            Hi! I&rsquo;m <strong>Sunita</strong>, and I crochet every piece by hand
            with love and care. What started as a quiet hobby during cozy winter evenings
            grew into something I hold close to my heart — a little shop where warmth,
            creativity, and craft come together.
          </p>
          <p className="about-text" style={{ marginTop: "1rem" }}>
            Each item is <strong>made-to-order</strong>, so it&rsquo;s truly one of a
            kind. Whether it&rsquo;s a tiny bunny for a baby shower or a snuggly blanket
            for a rainy day, every stitch is placed with intention and joy.
          </p>

          <p className="about-sig" aria-label="Signature: Sunita">
            — Sunita ♥
          </p>
        </div>
      </div>
    </section>
  );
}
