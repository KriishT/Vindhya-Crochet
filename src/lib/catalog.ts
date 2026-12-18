import { cache } from "react";
import { categories, products, type Category, type Product } from "./products";

export const STORE_URL = "https://www.vindhyacrochets.in";

export type Draft = {
  name?: string;
  category?: string;
  description?: string;
  price?: number;
  mediaId?: string;
  expires: number;
};

type CatalogState = {
  entries: Record<string, Partial<Product>>;
  categories?: Record<string, Category>;
  archivedIds?: string[];
  featuredIds?: string[];
  drafts: Record<string, Draft>;
  receipts: Record<string, { reply: string; timestamp: number }>;
};

function settings() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Catalog environment is missing");
  return { url, headers: { apikey: key } };
}

async function catalogRequest(query: string, init?: RequestInit) {
  const { url, headers } = settings();
  const response = await fetch(url + "/rest/v1/crochet_catalog?id=eq.1&" + query, {
    ...init,
    cache: "no-store",
    headers: { ...headers, "Content-Type": "application/json", ...init?.headers },
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error("Catalog request failed (" + response.status + ")");
  return response.json() as Promise<Array<{ revision: number; state: CatalogState }>>;
}

export async function readCatalog() {
  const [row] = await catalogRequest("select=revision,state");
  if (!row) throw new Error("Catalog row is missing");
  return row;
}

export async function writeCatalog(revision: number, state: CatalogState) {
  const rows = await catalogRequest("revision=eq." + revision, {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ state, revision: revision + 1 }),
  });
  return rows.length === 1;
}

export function mergeCatalog(entries: CatalogState["entries"]): Product[] {
  const merged = new Map(products.map((product) => [product.id, product]));
  for (const [id, entry] of Object.entries(entries)) {
    const original = merged.get(id);
    if (original) {
      merged.set(id, { ...original, ...entry, id });
    } else if (entry.name && entry.category && entry.description && entry.images?.length) {
      merged.set(id, {
        id,
        name: entry.name,
        category: entry.category,
        relatedGroup: entry.relatedGroup ?? entry.category,
        images: entry.images,
        description: entry.description,
        price: entry.price,
        soldOut: entry.soldOut,
      });
    }
  }
  return [...merged.values()];
}

export function mergeCategories(overrides: CatalogState["categories"] = {}): Category[] {
  const merged = new Map(categories.map((category) => [category.id, category]));
  for (const [id, category] of Object.entries(overrides)) {
    merged.set(id, { ...category, id });
  }
  return [...merged.values()];
}

const liveCatalogState = cache(async () => {
  if (!process.env.SUPABASE_URL && !process.env.SUPABASE_SECRET_KEY) return undefined;
  return (await readCatalog()).state;
});

export const defaultFeaturedIds = ["bloom-basket", "stitch-bunny", "teddy-keychain"];

export const listCatalog = cache(async () => {
  const state = await liveCatalogState();
  const archivedIds = new Set(state?.archivedIds);
  return mergeCatalog(state?.entries ?? {}).filter((product) => !archivedIds.has(product.id));
});

export async function listFeaturedProducts() {
  const [state, catalog] = await Promise.all([liveCatalogState(), listCatalog()]);
  const byId = new Map(catalog.map((product) => [product.id, product]));
  return (state?.featuredIds ?? defaultFeaturedIds).flatMap((id) => {
    const product = byId.get(id);
    return product ? [product] : [];
  });
}

export const listCategories = cache(async () => {
  return mergeCategories((await liveCatalogState())?.categories);
});

export async function storePhoto(key: string, type: string, bytes: ArrayBuffer) {
  const { url, headers } = settings();
  const path = "/storage/v1/object/";
  const object = "crochet-photos/" + key;
  const response = await fetch(url + path + object, {
    method: "POST",
    headers: { ...headers, "Content-Type": type, "x-upsert": "true", "Cache-Control": "max-age=31536000" },
    body: bytes,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Photo storage failed (" + response.status + ")");
  return url + path + "public/" + object;
}

export function productPrice(product: Product) {
  return product.price === undefined
    ? null
    : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(product.price);
}
