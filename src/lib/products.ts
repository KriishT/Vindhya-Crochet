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
  price?: number;
  soldOut?: boolean;
  video?: string; // optional making-of clip shown under the gallery
};

export type Category = {
  id: string;
  name: string;
  description: string;
  coverImage: string;
};

// ── Trending Categories ───────────────────────────────────────
export const categories: Category[] = [
  {
    id: "keychains",
    name: "Keychains",
    description: "Handcrafted miniature keychains — one for every mood.",
    coverImage: "/Bee_KeyChain1.webp",
  },
  {
    id: "flowers",
    name: "Flowers",
    description: "Everlasting crochet blooms that never wilt.",
    coverImage: "/Flower_Hibiscus_1.webp",
  },
  {
    id: "plushies",
    name: "Plushies",
    description: "Soft, squeezable amigurumi made with heart.",
    coverImage: "/Stitch_Bunny1.webp",
  },
  {
    id: "hair-accessories",
    name: "Hair Accessories",
    description: "Scrunchies, hair ties and blooms to wear in your hair.",
    coverImage: "/Flower_Hair_Ties1.webp",
  },
  {
    id: "bags",
    name: "Bags",
    description: "Little hand-crocheted bags for your everyday essentials.",
    coverImage: "/crochet_bag.webp",
  },
  {
    id: "home-decor",
    name: "Home & Decor",
    description: "Cosy accents that make a house feel handmade.",
    coverImage: "/dream_catcher.webp",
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
    images: ["/Bee_KeyChain1.webp", "/Bee_KeyChain2.webp"],
    description:
      "A sweet little crochet bee keychain, handcrafted in soft yellow and black yarn. Tiny, adorable, and made with love.",
  },
  {
    id: "pumpkin-keychain",
    name: "Pumpkin Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Pumpkin_Keychain1.webp"],
    description:
      "An irresistibly cute mini pumpkin keychain — perfect for autumn gifting or year-round charm.",
  },
  {
    id: "sunflower-keychain",
    name: "Sunflower Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Sunflower_Keychain1.webp"],
    description:
      "A bright and cheerful sunflower keychain that brings a ray of sunshine wherever it goes.",
  },
  {
    id: "teddy-keychain",
    name: "Teddy Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Teddy_KeyChain1.webp", "/Teddy_KeyChain2.webp"],
    description:
      "An adorable miniature teddy bear keychain — a pocket-sized best friend, made entirely by hand.",
  },
  {
    id: "nazar-knot",
    name: "Nazar Knot",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/Nazar_Knot1.webp"],
    description:
      "A traditional protective nazar (evil eye) knot keychain, crocheted with care to ward off bad vibes. Finished with a wooden bead and a soft tassel.",
  },
  {
    id: "turtle-keychain",
    name: "Turtle Keychain",
    category: "keychains",
    relatedGroup: "keychains",
    images: ["/turtle-keychain.webp"],
    description:
      "A little green turtle with a hand-stitched golden shell — a slow, steady companion for your keys or bag.",
  },

  // ── FLOWERS ──
  {
    id: "hibiscus",
    name: "Hibiscus",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Hibiscus_1.webp", "/Flower_Hibiscus_2.webp"],
    description:
      "A vibrant crochet hibiscus that captures the tropical bloom in yarn — a timeless piece of handmade art.",
  },
  {
    id: "lillies",
    name: "Lillies",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Lillies_1.webp"],
    description:
      "Graceful crochet lilies with soft, flowing petals — perfect as a forever keepsake.",
  },
  {
    id: "rose",
    name: "Rose",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Rose_1.webp"],
    description:
      "A classic crochet rose, handmade with love. The gift that lasts forever, one stitch at a time.",
  },
  {
    id: "tulip-sunflower",
    name: "Tulip & Sunflower",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Tulip_Sunflower_1.webp"],
    description:
      "A cheerful duo of crochet tulip and sunflower — bring the garden indoors, forever in bloom.",
  },
  {
    id: "white-sunflowers",
    name: "White Sunflowers",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_White_Sunflowers_1.webp"],
    description:
      "Elegant white crochet sunflowers with a delicate, airy feel — pure and timeless.",
  },
  {
    id: "poppy",
    name: "Lavender Poppy",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_Poppy.webp"],
    description:
      "A soft lavender poppy with ruffled petals, a sunny yellow centre and its own little bud on the stem. Wired throughout, so you can pose it just how you like.",
  },
  {
    id: "pink-yellow-lillies",
    name: "Pink & Yellow Lilies",
    category: "flowers",
    relatedGroup: "single-flowers",
    images: ["/Flower_pinkyellow_Lillies.webp"],
    description:
      "A pair of long-stemmed crochet lilies in blush pink and warm yellow, complete with embroidered stamens and leafy stems. Beautiful on their own or tucked into a bouquet.",
  },
  {
    id: "bloom-basket",
    name: "Bloom Basket",
    category: "flowers",
    relatedGroup: "arrangements",
    images: ["/Bloom_Basket1.webp", "/Bloom_Basket2.webp"],
    description:
      "A charming basket bursting with crochet blooms — the perfect handmade centrepiece or gift.",
  },
  {
    id: "twin-heart-vines",
    name: "Twin Heart Vines",
    category: "flowers",
    relatedGroup: "arrangements",
    images: ["/Twin-Heart Vines1.webp", "/Twin-Heart Vines2.webp"],
    description:
      "Romantic twin heart vine arrangement, woven together with love. Perfect for anniversaries and gifting.",
  },

  // ── PLUSHIES ──
  {
    id: "giraffe",
    name: "Giraffe",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Giraffe_Stitch1.webp"],
    description:
      "A tall, gentle crochet giraffe with that signature long neck. Soft, huggable and utterly charming.",
  },
  {
    id: "pikachu",
    name: "Pikachu",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Pikachu_Crochet1.webp"],
    description:
      "Everyone's favourite electric Pokémon, faithfully recreated in crochet. Gotta stitch 'em all!",
  },
  {
    id: "brown-bear",
    name: "Brown Bear",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Stitch_Bear_Brown1.webp", "/Stitch_Bear_Brown2.webp"],
    description:
      "A cuddly crochet brown bear plushie — soft enough to squeeze forever, sturdy enough to last a lifetime.",
  },
  {
    id: "stitch-bunny",
    name: "Stitch Bunny",
    category: "plushies",
    relatedGroup: "plushies",
    images: [
      "/Stitch_Bunny1.webp",
      "/Stitch_Bunny2.webp",
      "/Stitch_Bunnies_both.webp",
    ],
    description:
      "Soft, floppy-eared crochet bunnies — available as a pair or solo. Made with the most gentle yarn.",
  },
  {
    id: "heart-teddy",
    name: "Heart Teddy",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/heart_teddy.webp"],
    description:
      "A tiny blush-pink teddy holding a big red heart. The sweetest way to say I love you — and it never has to be put away.",
  },
  {
    id: "mocha-teddy",
    name: "Mocha Teddy Bear",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Teddy-Bear.webp", "/brown_teddy_bear.webp"],
    description:
      "A classic teddy in soft mocha yarn, with a hand-embroidered nose and little round ears. Made to be hugged for years.",
  },
  {
    id: "radha-krishna",
    name: "Radha Krishna Duo",
    category: "plushies",
    relatedGroup: "plushies",
    images: ["/Radhe-Krishna.webp"],
    description:
      "A hand-crocheted Radha Krishna pair — Radha in her pink saree, Krishna with his peacock feather and flute sash. Every detail, down to the jewellery, is stitched by hand. A heartfelt gift for weddings, housewarmings and festivals.",
  },

  // ── HAIR ACCESSORIES ──
  {
    id: "flower-hair-ties",
    name: "Flower Hair Ties",
    category: "hair-accessories",
    relatedGroup: "hair-accessories",
    images: ["/Flower_Hair_Ties1.webp", "/Flower_Hair_Ties2.webp"],
    description:
      "Puffy little crochet flowers on soft elastic hair ties, in yellow, blue, red and pink. Pick your favourite shade or take the whole set — custom colours always welcome.",
  },
  {
    id: "white-sunflower-hair-ties",
    name: "White Sunflower Hair Set",
    category: "hair-accessories",
    relatedGroup: "hair-accessories",
    images: [
      "/White_Sunflower_HairTie1.webp",
      "/White_Sunflower_HairTie_Closeup.webp",
    ],
    description:
      "Ivory sunflowers with golden centres and pearl beads, trailing on delicate green vines. A soft, bridal-looking hair set for weddings and festive days.",
  },
  {
    id: "pink-scrunchie",
    name: "Pink Ruffle Scrunchie",
    category: "hair-accessories",
    relatedGroup: "hair-accessories",
    images: ["/Crochet_Scrunchy1.webp", "/Crochet_Scrunchy2.webp"],
    description:
      "A generously ruffled scrunchie in two tones of pink — gentle on your hair and far prettier than anything off the shelf.",
  },

  // ── BAGS ──
  {
    id: "granny-square-tote",
    name: "Granny Square Tote",
    category: "bags",
    relatedGroup: "bags",
    images: ["/crochet_bag.webp"],
    description:
      "A roomy rose-pink tote built from hand-joined granny squares, each one blooming with a cream daisy and a deep blue centre. Sturdy shoulder straps and a soft, slouchy shape — lovely for a market run or a day out.",
  },
  {
    id: "blush-sling-bag",
    name: "Blush Sling Bag",
    category: "bags",
    relatedGroup: "bags",
    images: ["/earphone_bag.webp", "/earphone_bag_2.webp"],
    description:
      "A little blush-pink sling bag with a flap and a cherry-red button — just right for your phone, earphones and everyday odds and ends. Turn it around and there's a hand-appliquéd doll on the other side, braids and red dress and all.",
  },

  // ── HOME & DECOR ──
  {
    id: "rose-coaster",
    name: "Rose Coaster",
    category: "home-decor",
    relatedGroup: "home-decor",
    images: ["/Crochet_Coaster1.webp", "/Crochet_Coaster2.webp"],
    video: "/Coaster_Crochet_Vid.mp4",
    description:
      "A cream coaster ringed with tiny red roses and green leaves — a small handmade touch that makes an ordinary cup of chai feel special. Gather it up and it closes into a little pot of roses, so it looks just as lovely sitting on a shelf as it does under your cup.",
  },
  {
    id: "dream-catcher",
    name: "Dream Catcher",
    category: "home-decor",
    relatedGroup: "home-decor",
    images: ["/dream_catcher.webp"],
    description:
      "A mandala dream catcher crocheted in teal, purple, pink and white, finished with wooden beads and hand-tied tassels. Hang it by a window and let it catch the light.",
  },
];

// ── Helpers ───────────────────────────────────────────────────
export function getProductsByCategory(categoryId: string, catalog = products) {
  return catalog.filter((p) => p.category === categoryId);
}

export function getProductById(id: string, catalog = products) {
  return catalog.find((p) => p.id === id) ?? null;
}

export function getRelatedProducts(product: Product, catalog = products) {
  return catalog.filter(
    (p) => p.relatedGroup === product.relatedGroup && p.id !== product.id
  );
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id) ?? null;
}
