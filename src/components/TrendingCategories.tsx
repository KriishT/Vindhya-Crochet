import Link from "next/link";
import Image from "next/image";
import { listCategories } from "@/lib/catalog";

export default async function TrendingCategories() {
  const categories = await listCategories();
  return (
    <section className="section trending-section" id="categories" aria-label="Trending categories">
      <div className="container">
        <h2 className="trending-heading">Trending Categories</h2>

        <div className="trending-grid">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/categories/${c.id}`}
              className="trending-card"
              aria-label={`Browse ${c.name}`}
            >
              {/* Real product image */}
              <div className="trending-img">
                <Image
                  src={c.coverImage}
                  unoptimized={c.coverImage.startsWith("https://")}
                  alt={c.name}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <div className="trending-overlay" aria-hidden="true" />
                <span className="trending-overlay-label">{c.name}</span>
              </div>
              <p className="trending-label">{c.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
