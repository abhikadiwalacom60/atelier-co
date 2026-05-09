import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";

const ARTICLES = [
  {
    id: "a1",
    title: "The Modern Haveli: Old Soul, New Vision",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    tags: ["Living Room", "Heritage", "Jaipur"],
    excerpt: "How a Jaipur architect transformed a 200-year-old haveli into a masterclass of old and new — without losing the patina that makes it irreplaceable.",
    readTime: "8 min read",
    date: "November 2024",
  },
  {
    id: "a2",
    title: "Bandra West: The Art of the Considered Flat",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    tags: ["Bedroom", "Minimal", "Mumbai"],
    excerpt: "The art of doing more with less — a 900 sq ft flat in Bandra that proves restraint is the ultimate luxury.",
    readTime: "6 min read",
    date: "October 2024",
  },
  {
    id: "a3",
    title: "A Kerala Retreat: Where Monsoon Meets Design",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    tags: ["Outdoor", "Heritage", "Kerala"],
    excerpt: "Teak, stone, and monsoon-proof design — a weekend home that ages beautifully with every season.",
    readTime: "7 min read",
    date: "October 2024",
  },
  {
    id: "a4",
    title: "Rattan Renaissance: India Rediscovers Natural Materials",
    image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80",
    tags: ["Living Room", "Natural", "Trend"],
    excerpt: "Why the most discerning interiors in India are turning back to rattan, cane, and jute — and why this is not a trend.",
    readTime: "5 min read",
    date: "September 2024",
  },
  {
    id: "a5",
    title: "The Dining Room Deserves More",
    image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=1200&q=80",
    tags: ["Dining", "Design Theory"],
    excerpt: "In Indian homes, the dining room is often an afterthought. It should be the room we think about first.",
    readTime: "6 min read",
    date: "September 2024",
  },
  {
    id: "a6",
    title: "Light, the Forgotten Material",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
    tags: ["Lighting", "Design Theory"],
    excerpt: "The most transformative thing you can do to a room costs less than new furniture. It is learning to work with light.",
    readTime: "9 min read",
    date: "August 2024",
  },
];

export default function InspirationPage() {
  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Ideas & Editorials</p>
          <h1 className="font-serif text-5xl md:text-6xl">Room Inspiration</h1>
        </div>

        {/* Feature article */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="group cursor-pointer relative overflow-hidden aspect-[16/7] mb-6">
            <img
              src={ARTICLES[0].image}
              alt={ARTICLES[0].title}
              loading="eager"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-2xl">
              <div className="flex gap-3 mb-4">
                {ARTICLES[0].tags.map(tag => (
                  <span key={tag} className="text-[10px] tracking-widest uppercase bg-background/20 backdrop-blur-sm text-background px-3 py-1">{tag}</span>
                ))}
              </div>
              <h2 className="font-serif text-3xl md:text-5xl text-background leading-tight mb-3">{ARTICLES[0].title}</h2>
              <p className="text-background/80 text-sm">{ARTICLES[0].date} · {ARTICLES[0].readTime}</p>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.slice(1).map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group cursor-pointer"
              data-testid={`article-${article.id}`}
            >
              <div className="relative overflow-hidden aspect-[4/3] mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {article.tags.map(tag => (
                  <span key={tag} className="text-[10px] tracking-widest uppercase text-muted-foreground border border-border px-2 py-0.5">{tag}</span>
                ))}
              </div>
              <h2 className="font-serif text-xl mb-2 group-hover:text-primary transition-colors leading-snug">{article.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{article.excerpt}</p>
              <p className="text-xs text-muted-foreground">{article.date} · {article.readTime}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </Layout>
  );
}
