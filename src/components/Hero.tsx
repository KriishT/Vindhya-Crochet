import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-label="Welcome to Vindhya Crochets">
      {/* Tiled background pattern */}
      <svg
        className="hero-pattern"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="vc-pattern"
            x="0"
            y="0"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            {/* Yarn ball — top-left */}
            <circle cx="28" cy="28" r="16" fill="#F4A7B5" />
            <path
              d="M13 28 Q28 13 43 28 Q28 43 13 28"
              stroke="#E8748A"
              strokeWidth="2"
              fill="none"
            />
            <path d="M15 21 Q28 28 41 21" stroke="#E8748A" strokeWidth="1.3" fill="none" />
            <path d="M15 35 Q28 28 41 35" stroke="#E8748A" strokeWidth="1.3" fill="none" />
            <circle cx="28" cy="28" r="16" fill="none" stroke="#E8748A" strokeWidth="1" opacity="0.4" />

            {/* Small flower — top-right */}
            <circle cx="95" cy="22" r="4.5" fill="#E8748A" opacity="0.75" />
            <circle cx="95" cy="12" r="4"   fill="#F4A7B5" opacity="0.65" />
            <circle cx="104" cy="17" r="4"  fill="#F4A7B5" opacity="0.65" />
            <circle cx="104" cy="27" r="4"  fill="#F4A7B5" opacity="0.65" />
            <circle cx="95"  cy="32" r="4"  fill="#F4A7B5" opacity="0.65" />
            <circle cx="86"  cy="27" r="4"  fill="#F4A7B5" opacity="0.65" />
            <circle cx="86"  cy="17" r="4"  fill="#F4A7B5" opacity="0.65" />

            {/* Heart — bottom-left */}
            <path
              d="M22 88 C22 84 16 80 16 76 C16 72 22 72 22 76 C22 72 28 72 28 76 C28 80 22 84 22 88Z"
              fill="#E8748A"
              opacity="0.5"
            />

            {/* Small yarn — bottom-right */}
            <circle cx="92" cy="92" r="10" fill="#F4A7B5" opacity="0.7" />
            <path
              d="M82 92 Q92 82 102 92 Q92 102 82 92"
              stroke="#E8748A"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Tiny star — center */}
            <path
              d="M60 56 L61.5 61 L67 61 L62.5 64 L64 69 L60 66 L56 69 L57.5 64 L53 61 L58.5 61Z"
              fill="#F4A7B5"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vc-pattern)" />
      </svg>

      <div className="hero-content">
        <div className="hero-emblem" aria-hidden="true">
          <Image
            src="/Landing-image1.webp"
            alt="Crochet yarn ball"
            width={200}
            height={139}
            priority
          />
        </div>

        <h1 className="hero-logo">Vindhya Crochets</h1>

        <p className="hero-tagline">Every stitch tells a story</p>

        <a href="#categories" className="btn">
          Shop Now
        </a>

        {/* Decorative accent row */}
        <div className="hero-decor" aria-hidden="true">
          {/* Heart */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#E8748A">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {/* Star */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#F4A7B5">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
          {/* Sparkle */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8748A">
            <path d="M12 3 L13 10 L20 12 L13 14 L12 21 L11 14 L4 12 L11 10Z" />
          </svg>
          {/* Heart small */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#F4A7B5">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
