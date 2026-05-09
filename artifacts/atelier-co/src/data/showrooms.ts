export interface Showroom {
  id: string;
  name: string;
  city: string;
  state: string;
  suburb: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  image: string;
  description: string;
  productSlugs: string[];
  mapEmbed?: string;
}

export const showrooms: Showroom[] = [
  {
    id: "sr001",
    name: "Atelier & Co. Mumbai — Bandra",
    city: "Mumbai",
    state: "Maharashtra",
    suburb: "Bandra West",
    address: "14, Linking Road, Bandra West, Mumbai 400050",
    hours: "Monday–Saturday: 10am–7pm",
    phone: "+91 99999 00001",
    whatsapp: "919999900001",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    description: "Our flagship Mumbai atelier, set across three floors of a lovingly restored art deco building in Bandra West. Discover our full furniture collection alongside curated home accessories, textiles, and exclusive art.",
    productSlugs: ["florence-linen-sectional", "woven-jute-area-rug", "kashmiri-hand-knotted-rug", "handcrafted-terracotta-planter"],
  },
  {
    id: "sr002",
    name: "Atelier & Co. Mumbai — Worli",
    city: "Mumbai",
    state: "Maharashtra",
    suburb: "Worli",
    address: "High Street Phoenix, Worli, Mumbai 400013",
    hours: "Monday–Sunday: 10am–9pm",
    phone: "+91 99999 00019",
    whatsapp: "919999900019",
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&q=80",
    description: "Located within the iconic High Street Phoenix mall in Worli, our second Mumbai outpost focuses on our contemporary furniture lines and exclusive collections. Open seven days a week.",
    productSlugs: ["florence-linen-sectional", "velvet-daybed", "barcelona-accent-chair"],
  },
  {
    id: "sr003",
    name: "Stone & Form — Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    suburb: "C-Scheme",
    address: "B-12, C-Scheme, Jaipur 302001",
    hours: "Monday–Saturday: 10am–6pm",
    phone: "+91 99999 00002",
    whatsapp: "919999900002",
    image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=1200&q=80",
    description: "Our Jaipur atelier is a treasure for lovers of stone and metal. Set in a restored haveli in C-Scheme, the space showcases our marble, brass, and artisan textile collections in an environment of extraordinary beauty.",
    productSlugs: ["carrara-marble-coffee-table", "marble-pedestal-side-table", "brass-wall-sconce-pair", "indigo-block-print-cushion-set"],
  },
  {
    id: "sr004",
    name: "Atelier & Co. — Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    suburb: "Indiranagar",
    address: "100 Feet Road, Indiranagar, Bangalore 560038",
    hours: "Monday–Saturday: 10am–7pm",
    phone: "+91 99999 00003",
    whatsapp: "919999900003",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80",
    description: "Bangalore's most beautiful furniture destination, located on the tree-lined 100 Feet Road in Indiranagar. Our Bangalore atelier is the city's meeting point for designers, architects, and collectors.",
    productSlugs: ["arc-floor-lamp", "linen-storage-cabinet", "walnut-wall-shelving", "handpainted-silk-wall-art"],
  },
  {
    id: "sr005",
    name: "Terraforma — Surat",
    city: "Surat",
    state: "Gujarat",
    suburb: "Vesu",
    address: "VR Mall, Vesu, Surat 395007",
    hours: "Monday–Saturday: 10am–7pm",
    phone: "+91 99999 00005",
    whatsapp: "919999900005",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    description: "Surat's premier destination for outdoor and contemporary furniture. Our Vesu showroom specialises in the Terraforma outdoor collection and Lumière lighting, with a stunning display garden.",
    productSlugs: ["verano-teak-outdoor-sofa", "sculpted-terrazzo-lamp"],
  },
  {
    id: "sr006",
    name: "Aranya Woodcraft — Kochi",
    city: "Kochi",
    state: "Kerala",
    suburb: "Fort Kochi",
    address: "Heritage Walk, Fort Kochi 682001",
    hours: "Monday–Saturday: 9am–6pm",
    phone: "+91 99999 00006",
    whatsapp: "919999900006",
    image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=1200&q=80",
    description: "Housed in a 19th-century Portuguese warehouse in Fort Kochi, the Aranya Woodcraft showroom is a pilgrimage destination for lovers of reclaimed wood and heirloom furniture. The setting is inseparable from the pieces on display.",
    productSlugs: ["kerala-rosewood-dining-table"],
  },
  {
    id: "sr007",
    name: "Coastal Studio — Pune",
    city: "Pune",
    state: "Maharashtra",
    suburb: "Koregaon Park",
    address: "Koregaon Park, Pune 411001",
    hours: "Monday–Saturday: 10am–7pm",
    phone: "+91 99999 00007",
    whatsapp: "919999900007",
    image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80",
    description: "Our Pune home in the leafy, café-lined streets of Koregaon Park. The Coastal Studio showroom celebrates natural materials — rattan, teak, jute, cane — and the Indian coastal aesthetic.",
    productSlugs: ["rattan-dining-chairs", "cane-accent-chair", "woven-jute-area-rug"],
  },
  {
    id: "sr008",
    name: "Rajputana Weaves — Jodhpur",
    city: "Jodhpur",
    state: "Rajasthan",
    suburb: "Pal Road",
    address: "Pal Road, Jodhpur 342001",
    hours: "Monday–Saturday: 10am–6pm",
    phone: "+91 99999 00008",
    whatsapp: "919999900008",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80",
    description: "Our Jodhpur atelier is part showroom, part working studio. Visit to see our master weavers at their pit looms, and browse the Rajputana dhurrie collection alongside the Venice bed range.",
    productSlugs: ["venice-upholstered-bed", "handwoven-dhurrie-rug"],
  },
  {
    id: "sr009",
    name: "Maison Atelier — New Delhi",
    city: "New Delhi",
    state: "Delhi",
    suburb: "Hauz Khas",
    address: "Hauz Khas Village, New Delhi 110016",
    hours: "Monday–Saturday: 11am–7pm",
    phone: "+91 99999 00013",
    whatsapp: "919999900013",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80",
    description: "Nestled in the historic Hauz Khas Village, our Delhi atelier is a curated space that reflects the capital's taste for considered luxury. The showroom is set within a former artist's studio overlooking the deer park.",
    productSlugs: ["barcelona-accent-chair", "arc-floor-lamp", "indigo-block-print-cushion-set"],
  },
  {
    id: "sr010",
    name: "Lumière — Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    suburb: "Nungambakkam",
    address: "Nungambakkam High Road, Chennai 600034",
    hours: "Monday–Saturday: 10am–7pm",
    phone: "+91 99999 00017",
    whatsapp: "919999900017",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&q=80",
    description: "Our Chennai home on Nungambakkam High Road specialises in our lighting collections, ceramic artworks, and cane furniture. A destination for architects and interior designers across South India.",
    productSlugs: ["cane-accent-chair", "pendant-wabi-sabi-lamp", "arc-floor-lamp"],
  },
];

export function getShowroomById(id: string): Showroom | undefined {
  return showrooms.find(s => s.id === id);
}

export function getShowroomsByCity(city: string): Showroom[] {
  return showrooms.filter(s => s.city === city);
}
