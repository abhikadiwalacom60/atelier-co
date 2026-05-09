import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import { collections } from "@/data/collections";
import { useLocationStore } from "@/stores/locationStore";
import { useRecentlyViewedStore } from "@/stores/recentlyViewedStore";
import { formatINR } from "@/lib/formatters";

const CATEGORY_IMAGES: Record<string, string> = {
  Sofas: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  Beds: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  Dining: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&q=80",
  Lighting: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
  Rugs: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80",
  "Wall Decor": "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80",
  Outdoor: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  Storage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  "Accent Chairs": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
  "Side Tables": "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&q=80",
};

const CITY_IMAGES: Record<string, string> = {
  Mumbai: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
  "New Delhi": "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?w=600&q=80",
  Bangalore: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80",
  Pune: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80",
  Surat: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  Chennai: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80",
};

const CITIES = [
  { name: "Mumbai", state: "Maharashtra" },
  { name: "New Delhi", state: "Delhi" },
  { name: "Bangalore", state: "Karnataka" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Surat", state: "Gujarat" },
  { name: "Chennai", state: "Tamil Nadu" },
];

const MATERIALS = [
  { name: "Marble", image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&q=80", tag: "Marble" },
  { name: "Rattan", image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80", tag: "rattan" },
  { name: "Velvet", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80", tag: "velvet" },
  { name: "Teak", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", tag: "teak" },
];

const INSPIRATIONS = [
  {
    id: "i1",
    title: "The Modern Haveli",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    tags: ["Living Room", "Contemporary"],
    excerpt: "How a Jaipur architect transformed a 200-year-old haveli into a masterclass of old and new.",
  },
  {
    id: "i2",
    title: "A Mumbai Apartment Reimagined",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    tags: ["Bedroom", "Minimal"],
    excerpt: "The art of doing more with less — a 900 sq ft flat in Bandra that proves restraint is the ultimate luxury.",
  },
  {
    id: "i3",
    title: "The Kerala Retreat",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    tags: ["Outdoor", "Heritage"],
    excerpt: "Teak, stone, and monsoon-proof design — a weekend home that ages beautifully with every season.",
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    author: "Priya Mehta",
    city: "Mumbai",
    product: "Florence Linen Sectional",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    quote: "Atelier & Co. transformed our home. The Florence sectional is the most beautiful piece of furniture we've ever owned. Every guest asks about it.",
    productImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80",
  },
  {
    id: "t2",
    author: "Rajesh Kumar",
    city: "Bangalore",
    product: "Carrara Marble Coffee Table",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    quote: "The marble table is extraordinary. The veining is unlike anything I've seen in this price range. Truly heirloom quality.",
    productImage: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=200&q=80",
  },
  {
    id: "t3",
    author: "Ananya Sharma",
    city: "Delhi",
    product: "Kashmiri Hand-Knotted Rug",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    quote: "The Kashmiri rug is the most beautiful thing in our home. 300 knots per inch — you can feel the centuries of craft under your feet.",
    productImage: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=200&q=80",
  },
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {children}
  </motion.div>
);

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const bestsellers = products.filter(p => p.isBestseller);
  const newArrivals = products.filter(p => p.isNew);
  const locationStore = useLocationStore();
  const nearbyProducts = locationStore.city
    ? products.filter(p => p.location.city === locationStore.city)
    : [];
  const recentlyViewed = useRecentlyViewedStore(s => s.items);

  return (
    <Layout>
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen overflow-hidden" aria-label="Hero">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=90"
            alt="Atelier & Co. — luxury home interiors"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 max-w-screen-xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-background/80 text-xs tracking-[0.3em] uppercase mb-6"
          >
            India's Finest Home Interiors
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-background leading-[0.95] mb-8 max-w-3xl"
          >
            Furniture as it should be. Beautiful, enduring, yours.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-background/80 max-w-md mb-10 text-base leading-relaxed"
          >
            Curated from India's finest artisans and international ateliers. Every piece chosen for its singular quality. All purchases via WhatsApp — no checkout, no rush.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/shop" className="bg-background text-foreground px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-hero-shop">
              Explore Collection
            </Link>
            <Link href="/room-planner" className="border border-background text-background px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-background hover:text-foreground transition-colors" data-testid="link-hero-planner">
              Room Planner
            </Link>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-background/50"
          />
        </div>
      </section>

      {/* Category grid */}
      <section className="py-24 px-4 max-w-screen-xl mx-auto" aria-label="Shop by category">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Browse by Category</p>
            <h2 className="font-serif text-4xl md:text-5xl">Every Room, Considered</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <Link href={`/shop?category=${encodeURIComponent(cat)}`} data-testid={`link-category-${cat}`}>
                <div className="group relative overflow-hidden aspect-[3/4]">
                  <img
                    src={CATEGORY_IMAGES[cat]}
                    alt={cat}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/50 transition-colors" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <p className="font-serif text-base text-background">{cat}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-24 bg-muted/30" aria-label="Bestsellers">
        <div className="max-w-screen-xl mx-auto px-4">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Most Loved</p>
                <h2 className="font-serif text-4xl md:text-5xl">Bestsellers</h2>
              </div>
              <Link href="/shop?filter=bestseller" className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors" data-testid="link-view-bestsellers">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestsellers.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial divider */}
      <FadeIn>
        <section className="py-24 px-4 max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-6">Our Philosophy</p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
                Not decoration. A considered way of living.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe furniture should not merely fill space — it should give meaning to it. Every piece we curate begins with a question: will this still be beautiful in twenty years? Will it grow more meaningful, not less?
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We work exclusively with artisans and studios who share this conviction — people who understand that the right table is not just furniture, it is the setting for a lifetime of meals.
              </p>
              <Link href="/story" className="flex items-center gap-3 text-sm tracking-widest uppercase hover:gap-4 transition-all" data-testid="link-our-story">
                Read Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80"
                alt="Atelier craftsmanship"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 max-w-[200px]">
                <p className="font-serif text-3xl mb-1">200+</p>
                <p className="text-xs text-muted-foreground tracking-wider">Artisan partners across India</p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* New Arrivals */}
      <section className="py-24 bg-card" aria-label="New arrivals">
        <div className="max-w-screen-xl mx-auto px-4">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Just Arrived</p>
                <h2 className="font-serif text-4xl md:text-5xl">New Arrivals</h2>
              </div>
              <Link href="/shop?filter=new" className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Near You */}
      {nearbyProducts.length > 0 && (
        <section className="py-24 px-4 max-w-screen-xl mx-auto" aria-label="Products near you">
          <FadeIn>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Available in {locationStore.city}</p>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl mb-12">Near You</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {nearbyProducts.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Shop by City */}
      <section className="py-24 bg-muted/30" aria-label="Shop by city">
        <div className="max-w-screen-xl mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Find Us Across India</p>
              <h2 className="font-serif text-4xl md:text-5xl">Shop by City</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CITIES.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={`/shop/${city.state}/${city.name}`} data-testid={`link-city-${city.name}`}>
                  <div className="group relative overflow-hidden aspect-video">
                    <img
                      src={CITY_IMAGES[city.name]}
                      alt={city.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/55 transition-colors" />
                    <div className="absolute inset-0 flex flex-col justify-end p-5">
                      <p className="font-serif text-xl text-background">{city.name}</p>
                      <p className="text-xs text-background/70 mt-0.5">{city.state}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Feature */}
      <section className="py-24 px-4 max-w-screen-xl mx-auto" aria-label="Curated collections">
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Thoughtfully Assembled</p>
              <h2 className="font-serif text-4xl md:text-5xl">Curated Collections</h2>
            </div>
            <Link href="/collections" className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              All Collections <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.slice(0, 3).map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/collections`} data-testid={`link-collection-${col.id}`}>
                <div className="group">
                  <div className="relative overflow-hidden aspect-[4/3] mb-4">
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl mb-2">{col.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{col.description}</p>
                  <p className="mt-3 text-xs tracking-widest uppercase flex items-center gap-2 group-hover:gap-3 transition-all">
                    Explore <ArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Room Inspiration */}
      <section className="py-24 bg-card" aria-label="Room inspiration">
        <div className="max-w-screen-xl mx-auto px-4">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Ideas & Editorials</p>
                <h2 className="font-serif text-4xl md:text-5xl">Room Inspiration</h2>
              </div>
              <Link href="/inspiration" className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {INSPIRATIONS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href="/inspiration">
                  <div className="group">
                    <div className="relative overflow-hidden aspect-[3/4] mb-4">
                      <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex gap-2 mb-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-[10px] tracking-widest uppercase text-muted-foreground border border-border px-2 py-0.5">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-serif text-xl mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.excerpt}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-24 px-4 max-w-screen-xl mx-auto" aria-label="Shop by material">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">From the Earth</p>
            <h2 className="font-serif text-4xl md:text-5xl">Material Spotlight</h2>
          </div>
        </FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MATERIALS.map((mat, i) => (
            <motion.div
              key={mat.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/shop?material=${mat.tag}`} data-testid={`link-material-${mat.name}`}>
                <div className="group relative overflow-hidden aspect-square">
                  <img src={mat.image} alt={mat.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/45 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="font-serif text-2xl text-background">{mat.name}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Room Planner CTA */}
      <FadeIn>
        <section className="py-24 bg-foreground text-background" aria-label="Room planner call to action">
          <div className="max-w-screen-xl mx-auto px-4 text-center">
            <p className="text-xs tracking-[0.3em] text-background/60 uppercase mb-4">New</p>
            <h2 className="font-serif text-5xl md:text-6xl mb-6">Find Your Style</h2>
            <p className="text-background/70 max-w-lg mx-auto mb-10 leading-relaxed">
              Answer five questions. Receive a curated moodboard of products matched perfectly to your room, your style, and your budget.
            </p>
            <Link href="/room-planner" className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors" data-testid="link-room-planner-cta">
              Take the Style Quiz <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* Testimonials */}
      <section className="py-24 px-4 max-w-screen-xl mx-auto" aria-label="Customer testimonials">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">From Our Clients</p>
            <h2 className="font-serif text-4xl md:text-5xl">Living with Atelier</h2>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border border-border p-8"
            >
              <p className="font-serif text-lg leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.author} loading="lazy" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.city} · {t.product}</p>
                </div>
                <img src={t.productImage} alt={t.product} loading="lazy" className="w-12 h-12 object-cover ml-auto border border-border" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="py-24 bg-muted/30" aria-label="Recently viewed">
          <div className="max-w-screen-xl mx-auto px-4">
            <FadeIn>
              <h2 className="font-serif text-3xl mb-10">Recently Viewed</h2>
            </FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {recentlyViewed.slice(0, 4).map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
