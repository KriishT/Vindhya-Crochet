import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";

// Hand-pick 3 featured products (one from each category)
const FEATURED_IDS = ["bloom-basket", "stitch-bunny", "teddy-keychain"];

export default function FeaturedProducts() {
  const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id)!);

  return (
    <section className="section featured-section" id="featured" aria-label="Featured products">
      <div className="container">
        <div className="featured-header">
          <h2 className="featured-title">Featured Products</h2>
          <Link href="/categories/flowers" className="featured-view-all">
            View All &rarr;
          </Link>
        </div>

        <div className="featured-grid">
          {featured.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="featured-card"
              aria-label={item.name}
            >
              <div className="featured-thumb">
                <span className="featured-badge">Bestseller</span>
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="featured-info">
                <p className="featured-name">{item.name}</p>
                <p className="featured-price">Made to order</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
