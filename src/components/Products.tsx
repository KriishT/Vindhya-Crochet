const products = [
  {
    name: "Throw Blanket",
    description:
      "This unique round throw blanket transforms into a gorgeous flower bouquet — a keepsake as beautiful as it is cosy.",
    cta: "Check Collection",
    bg: "linear-gradient(150deg, #fde8ee 0%, #f9c8d4 100%)",
    illustration: (
      <svg
        width="130"
        height="130"
        viewBox="0 0 130 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Round throw blanket"
      >
        {/* Outer blanket circle */}
        <circle cx="65" cy="65" r="56" fill="#FFF8F8" stroke="#F4A7B5" strokeWidth="2.5" />

        {/* Crochet texture rings */}
        <circle cx="65" cy="65" r="44" fill="none" stroke="#F4A7B5" strokeWidth="1.5" strokeDasharray="4 5" />
        <circle cx="65" cy="65" r="32" fill="none" stroke="#E8748A" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.7" />
        <circle cx="65" cy="65" r="20" fill="none" stroke="#F4A7B5" strokeWidth="1.5" strokeDasharray="3 4" />

        {/* Centre flower */}
        <circle cx="65" cy="65" r="9"  fill="#E8748A" opacity="0.85" />
        <circle cx="65" cy="51" r="7"  fill="#F4A7B5" opacity="0.8" />
        <circle cx="65" cy="79" r="7"  fill="#F4A7B5" opacity="0.8" />
        <circle cx="51" cy="65" r="7"  fill="#F4A7B5" opacity="0.8" />
        <circle cx="79" cy="65" r="7"  fill="#F4A7B5" opacity="0.8" />
        <circle cx="55" cy="55" r="6"  fill="#F9C4D0" opacity="0.75" />
        <circle cx="75" cy="55" r="6"  fill="#F9C4D0" opacity="0.75" />
        <circle cx="55" cy="75" r="6"  fill="#F9C4D0" opacity="0.75" />
        <circle cx="75" cy="75" r="6"  fill="#F9C4D0" opacity="0.75" />

        {/* Wavy border suggestion */}
        <path
          d="M65 9 Q70 14 65 19 Q60 24 65 29"
          stroke="#E8748A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5"
        />
        <path
          d="M65 101 Q70 106 65 111 Q60 116 65 121"
          stroke="#E8748A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5"
        />
      </svg>
    ),
  },
  {
    name: "Baby Sets",
    description:
      "Lovingly crafted with the softest yarn and gentle care — perfect for snuggles, playtime, or precious gifting moments.",
    cta: "Check Collection",
    bg: "linear-gradient(150deg, #fde0ec 0%, #f9bece 100%)",
    illustration: (
      <svg
        width="130"
        height="130"
        viewBox="0 0 130 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Baby set"
      >
        {/* Onesie body */}
        <path
          d="M38 50 L25 38 L38 32 L46 44 L84 44 L92 32 L105 38 L92 50 L92 100 C92 103 89 106 86 106 L44 106 C41 106 38 103 38 100 Z"
          fill="#FFF8F8" stroke="#F4A7B5" strokeWidth="2.2" strokeLinejoin="round"
        />
        {/* Collar snap */}
        <path d="M58 44 Q65 54 72 44" stroke="#E8748A" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="65" cy="56" r="3" fill="#F4A7B5" />
        <circle cx="65" cy="70" r="3" fill="#F4A7B5" />
        <circle cx="65" cy="84" r="3" fill="#F4A7B5" />

        {/* Sleeve cuffs */}
        <rect x="22" y="34" width="16" height="8"  rx="4" fill="#F4A7B5" opacity="0.8" />
        <rect x="92" y="34" width="16" height="8"  rx="4" fill="#F4A7B5" opacity="0.8" />

        {/* Pocket heart */}
        <path
          d="M52 74 C52 71 48 68 48 65 C48 62 52 62 52 65 C52 62 56 62 56 65 C56 68 52 71 52 74Z"
          fill="#E8748A" opacity="0.7"
        />
      </svg>
    ),
  },
  {
    name: "Bags",
    description:
      "Discover our collection of beautifully crafted crochet bags. Each bag is made with care and attention to detail, making it your new favourite!",
    cta: "Shop Now",
    bg: "linear-gradient(150deg, #fdd5e0 0%, #f4a7b5 100%)",
    illustration: (
      <svg
        width="130"
        height="130"
        viewBox="0 0 130 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Crochet bag"
      >
        {/* Handles */}
        <path
          d="M45 52 C45 38 50 28 65 28 C80 28 85 38 85 52"
          stroke="#5C2D3A" strokeWidth="5" fill="none" strokeLinecap="round"
        />

        {/* Bag body */}
        <rect x="22" y="50" width="86" height="68" rx="14" fill="#FFF8F8" stroke="#F4A7B5" strokeWidth="2.2" />

        {/* Crochet mesh texture */}
        {[34, 50, 66, 82, 98].map((x) =>
          [62, 76, 90, 104].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#F4A7B5" opacity="0.55" />
          ))
        )}

        {/* Clasp */}
        <rect x="57" y="48" width="16" height="9" rx="4.5" fill="#E8748A" />
        <circle cx="65" cy="52.5" r="2.5" fill="#FFF8F8" />

        {/* Decorative bow on side */}
        <path d="M26 72 C22 68 18 70 22 74 C26 78 30 74 26 72Z" fill="#F4A7B5" opacity="0.8" />
        <path d="M26 72 C22 76 18 74 22 70 C26 66 30 70 26 72Z" fill="#F4A7B5" opacity="0.8" />
        <circle cx="26" cy="72" r="2.5" fill="#E8748A" opacity="0.9" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section className="section" id="products" aria-label="Featured products">
      <div className="container">
        <div className="section-eyebrow">
          <div className="divider-row" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8748A">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="section-tag">Handpicked for you</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8748A">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <h2 className="section-title">Featured Products</h2>
        <p className="section-sub">
          Every piece is made-to-order with premium yarn. Pick your colours and
          I&rsquo;ll crochet it just for you.
        </p>

        <div className="products-grid">
          {products.map((p) => (
            <article key={p.name} className="product-card">
              {/* Placeholder image area */}
              <div
                className="product-thumb"
                style={{ background: p.bg }}
                aria-hidden="true"
              >
                {p.illustration}
              </div>

              {/* Text content */}
              <div className="product-info">
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.description}</p>
                <a href="#contact" className="product-link">
                  {p.cta}&nbsp;&rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
