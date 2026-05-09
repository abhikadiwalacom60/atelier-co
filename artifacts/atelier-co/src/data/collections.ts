export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  productSlugs: string[];
  tags: string[];
}

export const collections: Collection[] = [
  {
    id: "c001",
    slug: "the-atelier-apartment",
    name: "The Atelier Apartment",
    description: "A complete living space curated for the discerning urban collector — every piece chosen for its ability to coexist in considered harmony.",
    longDescription: "This collection tells the story of a thoughtfully assembled city apartment — not decorated, but curated. Each piece has been chosen for its singular quality and its ability to share space gracefully with the others. The result is a home that feels like it has always been exactly as it is.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    productSlugs: ["florence-linen-sectional", "carrara-marble-coffee-table", "arc-floor-lamp", "woven-jute-area-rug", "sculpted-terrazzo-lamp"],
    tags: ["living room", "complete room", "contemporary"],
  },
  {
    id: "c002",
    slug: "the-heritage-dining-room",
    name: "The Heritage Dining Room",
    description: "India's finest dining furniture — pieces that transform every meal into an occasion worthy of the table.",
    longDescription: "The dining room is the original social space — the room where family gathers, where guests are welcomed, where conversations become memories. This collection brings together our most distinguished dining pieces, each worthy of anchoring a room designed for living well.",
    image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=1200&q=80",
    productSlugs: ["kerala-rosewood-dining-table", "rattan-dining-chairs", "pendant-wabi-sabi-lamp", "handwoven-dhurrie-rug"],
    tags: ["dining", "heritage", "statement"],
  },
  {
    id: "c003",
    slug: "artisan-india",
    name: "Artisan India",
    description: "Celebrating the living craft traditions of India — 22 states, 500 years of technique, all under one roof.",
    longDescription: "India's craft traditions are among the most diverse and sophisticated on Earth. This collection is our attempt to represent that extraordinary breadth — from the silk weavers of Kashmir to the pottery wheels of Khurja, from the block printers of Bagru to the metalworkers of Jaipur. Every piece is made by hand, by a named artisan, using materials and techniques that trace directly to India's cultural heritage.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&q=80",
    productSlugs: ["kashmiri-hand-knotted-rug", "indigo-block-print-cushion-set", "handcrafted-terracotta-planter", "handpainted-silk-wall-art", "woven-jute-area-rug", "handwoven-dhurrie-rug"],
    tags: ["artisan", "craft", "India", "handmade"],
  },
  {
    id: "c004",
    slug: "the-master-bedroom",
    name: "The Master Bedroom",
    description: "A bedroom that functions like a private sanctuary — furniture chosen for the quality of rest it enables.",
    longDescription: "Sleep is not merely rest — it is restoration. The bedroom should be the most considered room in the home, and these pieces have been chosen with that philosophy in mind. Soft surfaces, considered light, materials that breathe. A master bedroom that feels like the best hotel room you have ever stayed in, but infinitely more yours.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    productSlugs: ["venice-upholstered-bed", "brass-wall-sconce-pair", "marble-pedestal-side-table", "sculpted-terrazzo-lamp", "kashmiri-hand-knotted-rug"],
    tags: ["bedroom", "sanctuary", "sleep"],
  },
  {
    id: "c005",
    slug: "brass-and-marble",
    name: "Brass & Marble",
    description: "The eternal pairing — warm metal and cool stone, a dialogue between materials that has defined luxury for centuries.",
    longDescription: "Brass and marble are the language of permanence. Civilisations have used these materials to mark what matters most. In this collection, we bring them into the domestic sphere — not as symbols of grandeur, but as participants in daily life. A coffee table that outlasts fashion. A lamp that develops character with age. Pieces that grow more beautiful the longer they are lived with.",
    image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=1200&q=80",
    productSlugs: ["carrara-marble-coffee-table", "arc-floor-lamp", "brass-wall-sconce-pair", "marble-pedestal-side-table"],
    tags: ["brass", "marble", "luxury materials"],
  },
  {
    id: "c006",
    slug: "the-terrace-garden",
    name: "The Terrace Garden",
    description: "For the Indian outdoor space — furniture built to withstand every season while remaining beautiful through all of them.",
    longDescription: "The Indian climate demands more from outdoor furniture than almost any other. Monsoon rain, coastal humidity, intense summer heat — our outdoor collection is built specifically to meet these challenges without compromise. Every piece in this collection will grow more beautiful with exposure to the elements, developing the natural patina that only time and weather can produce.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    productSlugs: ["verano-teak-outdoor-sofa", "handcrafted-terracotta-planter"],
    tags: ["outdoor", "terrace", "garden", "teak"],
  },
  {
    id: "c007",
    slug: "the-reading-room",
    name: "The Reading Room",
    description: "Everything a proper reading room requires — the chair, the light, the shelves, the rug underfoot.",
    longDescription: "There is a particular pleasure to a room designed for reading — the right chair at the right angle, the light falling precisely where it is needed, the books within reach, the rug that softens the floor beneath bare feet. This collection assembles all the pieces that make that room possible.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
    productSlugs: ["barcelona-accent-chair", "arc-floor-lamp", "walnut-wall-shelving", "woven-jute-area-rug"],
    tags: ["reading room", "study", "books"],
  },
  {
    id: "c008",
    slug: "natural-materials",
    name: "Natural Materials",
    description: "Jute, rattan, cane, terracotta — a collection celebrating materials that come directly from the earth.",
    longDescription: "Before there was interior design, there was craft — the human instinct to shape natural materials into objects of beauty and utility. This collection returns to those origins: jute from the fields of Bengal, rattan from the forests of Indonesia, cane from the rivers of South India, clay from the earth of Rajasthan. Materials that connect us to the natural world, even in the most urban of homes.",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200&q=80",
    productSlugs: ["woven-jute-area-rug", "rattan-dining-chairs", "cane-accent-chair", "handcrafted-terracotta-planter", "pendant-wabi-sabi-lamp"],
    tags: ["natural", "sustainable", "artisan", "earth materials"],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find(c => c.slug === slug);
}
