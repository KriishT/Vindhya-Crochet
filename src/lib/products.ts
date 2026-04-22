// ─────────────────────────────────────────────────────────────
//  Vindhya Crochets — product & category data
//  ← Update WHATSAPP_NUMBER with your number (country code + number, no +)
// ─────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = "919819442373";

export type Product = {
  id: string;
  name: string;
  category: string;
  relatedGroup: string; // only products in the same group appear in dropdown
  images: string[];
  description: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  coverImage: string;
};

// ── 3 Trending Categories ─────────────────────────────────────
export const categories: Category[] = [
  {
    id: "keychains",
    name: "Keychains",
    description: "Handcrafted miniature keychains — one for every mood.",
    coverImage: "/Bee_KeyChain1.jpg",
  },
  {
    id: "flowers",
    name: "Flowers",
    description: "Everlasting crochet blooms that never wilt.",
    coverImage: "/Flower_Hibiscus_1.jpg",
  },
  {
    id: "plushies",
    name: "Plushies",
    description: "Soft, squeezable amigurumi made with heart.",
    coverImage: "/Stitch_Bunny1.jpg",
  },
];

// ── All Products ──────────────────────────────────────────────
export const products: Product[] = [
  // ── KEYCHAINS ──
  {
    id: "bee-keychain",
    name: "Bee Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Bee_KeyChain1.jpg", "/Bee_KeyChain2.jpg"],
    description:
      "A sweet little crochet bee keychain, handcrafted in soft yellow and black yarn. Tiny, adorable, and made with love.",
  },
  {
    id: "pumpkin-keychain",
    name: "Pumpkin Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Pumpkin_Keychain1.jpg"],
    description:
      "An irresistibly cute mini pumpkin keychain — perfect for autumn gifting or year-round charm.",
  },
  {
    id: "sunflower-keychain",
    name: "Sunflower Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Sunflower_Keychain1.jpg"],
    description:
      "A bright and cheerful sunflower keychain that brings a ray of sunshine wherever it goes.",
  },
  {
    id: "teddy-keychain",
    name: "Teddy Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Teddy_KeyChain1.jpg", "/Teddy_KeyChain2.jpg"],
    description:
      "An adorable miniature teddy bear keychain — a pocket-sized best friend, made entirely by hand.",
  },
  {
    id: "nazar-knot",
    name: "Nazar Knot",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Nazar_Knot1.jpg"],
    description:
      "A traditional protective nazar (evil eye) knot keychain, crocheted with care to ward off bad vibes.",
  },

  // ── FLOWERS ──
  {
    id: "hibiscus",
    name: "Hibiscus",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Hibiscus_1.jpg", "/Flower_Hibiscus_2.jpg"],
    description:
      "A vibrant crochet hibiscus that captures the tropical bloom in yarn — a timeless piece of handmade art.",
  },
  {
    id: "lillies",
    name: "Lillies",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Lillies_1.jpg"],
    description:
      "Graceful crochet lilies with soft, flowing petals — perfect as a forever keepsake.",
  },
  {
    id: "rose",
    name: "Rose",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Rose_1.jpg"],
    description:
      "A classic crochet rose, handmade with love. The gift that lasts forever, one stitch at a time.",
  },
  {
    id: "tulip-sunflower",
    name: "Tulip & Sunflower",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Tulip_Sunflower_1.jpg"],
    description:
      "A cheerful duo of crochet tulip and sunflower — bring the garden indoors, forever in bloom.",
  },
  {
    id: "white-sunflowers",
    name: "White Sunflowers",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_White_Sunflowers_1.jpg"],
    description:
      "Elegant white crochet sunflowers with a delicate, airy feel — pure and timeless.",
  },
  {
    id: "bloom-basket",
    name: "Bloom Basket",
    category: "flowers",
    relatedGroup: "arrangements",
    images: ["/Bloom_Basket1.jpg", "/Bloom_Basket2.jpg"],
    description:
      "A charming basket bursting with crochet blooms — the perfect handmade centrepiece or gift.",
  },
  {
    id: "twin-heart-vines",
    name: "Twin Heart Vines",
    category: "flowers",
    relatedGroup: "arrangements",
    images: ["/Twin-Heart Vines1.jpg", "/Twin-Heart Vines2.jpg"],
    description:
      "Romantic twin heart vine arrangement, woven together with love. Perfect for anniversaries and gifting.",
  },

  // ── PLUSHIES ──
  {
    id: "giraffe",
    name: "Giraffe",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Giraffe_Stitch1.jpg"],
    description:
      "A tall, gentle crochet giraffe with that signature long neck. Soft, huggable and utterly charming.",
  },
  {
    id: "pikachu",
    name: "Pikachu",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Pikachu_Crochet1.jpg"],
    description:
      "Everyone's favourite electric Pokémon, faithfully recreated in crochet. Gotta stitch 'em all!",
  },
  {
    id: "brown-bear",
    name: "Brown Bear",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Stitch_Bear_Brown1.jpg", "/Stitch_Bear_Brown2.jpg"],
    description:
      "A cuddly crochet brown bear plushie — soft enough to squeeze forever, sturdy enough to last a lifetime.",
  },
  {
    id: "stitch-bunny",
    name: "Stitch Bunny",
    category: "plushies",
    relatedGroup: "plushies",
    images: [
      "/Stitch_Bunny1.jpg",
      "/Stitch_Bunny2.jpg",
      "/Stitch_Bunnies_both.jpg",
    ],
    description:
      "Soft, floppy-eared crochet bunnies — available as a pair or solo. Made with the most gentle yarn.",
  },
];

// ── Helpers ───────────────────────────────────────────────────
export function getProductsByCategory(categoryId: string) {
  return products.filter((p) => p.category === categoryId);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id) ?? null;
}

export function getRelatedProducts(product: Product) {
  return products.filter(
    (p) => p.relatedGroup === product.relatedGroup && p.id !== product.id
  );
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id) ?? null;
}
