import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay }}
  >
    {children}
  </motion.div>
);

export default function StoryPage() {
  return (
    <Layout>
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=1920&q=90"
          alt="Atelier & Co. craftsmanship"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs tracking-[0.4em] text-background/70 uppercase mb-4"
          >
            Est. 2019 · India
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-serif text-5xl md:text-7xl text-background"
          >
            Our Story
          </motion.h1>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 py-24 space-y-24">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-serif text-2xl md:text-3xl leading-relaxed italic text-muted-foreground">
              "We started Atelier & Co. because we were tired of choosing between beautiful and Indian. We refused to accept that those two things were in conflict."
            </p>
            <p className="mt-6 text-xs tracking-widest uppercase text-muted-foreground">— Founders, Atelier & Co.</p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">The Beginning</p>
              <h2 className="font-serif text-4xl mb-6">A napkin sketch in Jaipur</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In 2019, in a small riad in the old city of Jaipur, two friends — a furniture designer and an architect — made a pact. They would create a platform that brought India's extraordinary craft traditions into the contemporary home, without compromise and without apology.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At the time, the choice for the Indian buyer seemed stark: international furniture at international prices, or domestic furniture that felt like a concession. They believed a third path existed, and set out to find it.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=800&q=80"
                alt="Atelier workshop"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-card border border-border p-5">
                <p className="font-serif text-2xl">2019</p>
                <p className="text-xs text-muted-foreground">Year founded</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">The Craft</p>
              <h2 className="font-serif text-4xl mb-6">Finding the makers</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The first year was spent entirely on the road — from the jute weavers of Murshidabad to the marble workshops of Makrana, from the rattan craftspeople of Kerala to the block printers of Bagru. What we found astonished us.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                India's craft communities are not relics of the past. They are living, evolving traditions, practised by families who have been refining their craft for generations. They needed a new kind of partner — one who valued quality over volume, and who could connect their extraordinary work with buyers who would appreciate it.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we work with 200+ artisan partners across 22 Indian states. Every one of them is named on our website. Every piece they make carries their story.
              </p>
            </div>
            <div className="md:order-1">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
                alt="Artisan at work"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="bg-foreground text-background p-12 md:p-20">
            <p className="text-xs tracking-[0.3em] text-background/60 uppercase mb-8">Our Numbers</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              {[
                { number: "200+", label: "Artisan partners" },
                { number: "22", label: "Indian states" },
                { number: "10", label: "Showrooms" },
                { number: "5,000+", label: "Happy homes" },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="font-serif text-4xl md:text-5xl mb-2">{stat.number}</p>
                  <p className="text-xs text-background/60 tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Sustainability</p>
            <h2 className="font-serif text-4xl mb-6">The long view</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <p className="text-muted-foreground leading-relaxed">
                We are committed to the proposition that beautiful furniture and sustainable practice are not in tension — they are the same thing. Truly beautiful furniture is built to last. It uses materials that come from the earth and can return to it. It is made by people who are fairly compensated for extraordinary skill.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our sustainability commitments are not marketing language. They include: exclusively FSC-certified timber, natural dyes only in our textile partners, a carbon offset programme for all deliveries, packaging that is 100% recyclable, and a repair and restoration service that extends the life of every piece we sell.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="text-center border border-border p-12">
            <h2 className="font-serif text-4xl mb-4">Begin Your Collection</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Every Atelier & Co. piece begins with a conversation. Browse our collection and reach out via WhatsApp when something speaks to you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/shop" className="flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors" data-testid="link-story-shop">
                Explore Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/showrooms" className="flex items-center gap-3 border border-border px-8 py-4 text-sm tracking-widest uppercase hover:border-foreground transition-colors">
                Visit a Showroom
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </Layout>
  );
}
