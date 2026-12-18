import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { listCatalog, listCategories, productPrice } from "@/lib/catalog";
import { getProductsByCategory, categories } from "@/lib/products";

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = (await listCategories()).find((item) => item.id === slug);
  if (!category) return {};
  return {
    title: `${category.name} — Handmade Crochet`,
    description: `${category.description} Shop handmade ${category.name.toLowerCase()} by Vindhya Crochets — made-to-order with love.`,
    openGraph: {
      title: `${category.name} | Vindhya Crochets`,
      description: category.description,
      images: [{ url: category.coverImage, alt: category.name }],
    },
    alternates: {
      canonical: `https://www.vindhyacrochets.in/categories/${slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = (await listCategories()).find((item) => item.id === slug);
  if (!category) notFound();

  const categoryProducts = getProductsByCategory(slug, await listCatalog());

  return (
    <div className="store-page">
      {/* Top nav */}
      <div className="store-topbar">
        <div className="container store-topbar-inner">
          <Link href="/" className="store-back">
            ← Home
          </Link>
          <Link href="/" className="store-nav-logo">
            Vindhya Crochets
          </Link>
          <div className="store-topbar-spacer" />
        </div>
      </div>

      {/* Category header */}
      <header className="store-header">
        <div className="container">
          <h1 className="store-heading">{category.name}</h1>
          {category.description && <p className="store-heading-sub">{category.description}</p>}
        </div>
      </header>

      {/* Product grid */}
      <main className="container store-grid-wrap">
        {categoryProducts.length === 0 && <p>More handmade pieces coming soon.</p>}
        <div className="store-grid">
          {categoryProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="store-card"
            >
              <div className="store-card-img">
                <Image
                  src={product.images[0]}
                  unoptimized={product.images[0].startsWith("https://")}
                  alt={product.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="store-card-info">
                <h3 className="store-card-name">{product.name}</h3>
                <span className="store-card-cta">{product.soldOut ? "Sold out" : productPrice(product) ?? "View Details →"}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
