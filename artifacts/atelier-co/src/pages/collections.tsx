import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { collections } from "@/data/collections";
import { getProductBySlug } from "@/data/products";
import { useState } from "react";

export default function CollectionsPage() {
  const [activeCollection, setActiveCollection] = useState<string | null>(null);

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Thoughtfully Assembled</p>
          <h1 className="font-serif text-5xl md:text-6xl">Collections</h1>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto leading-relaxed">
            Every collection is a considered argument about how a room should feel. Not a catalogue — a point of view.
          </p>
        </div>

        <div className="space-y-32">
          {collections.map((col, i) => {
            const collectionProducts = col.productSlugs
              .map(slug => getProductBySlug(slug))
              .filter(Boolean)
              .slice(0, 4) as NonNullable<ReturnType<typeof getProductBySlug>>[];

            const isReversed = i % 2 === 1;

            return (
              <motion.section
                key={col.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                data-testid={`collection-${col.id}`}
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-center mb-12 ${isReversed ? "lg:grid-flow-col-dense" : ""}`}>
                  <div className={`relative overflow-hidden aspect-[4/3] ${isReversed ? "lg:col-start-2" : ""}`}>
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={isReversed ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">
                      {col.tags.join(" · ")}
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6">{col.name}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">{col.description}</p>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-8">{col.longDescription}</p>
                    <button
                      onClick={() => setActiveCollection(activeCollection === col.id ? null : col.id)}
                      className="flex items-center gap-3 text-sm tracking-widest uppercase hover:gap-4 transition-all"
                      data-testid={`button-explore-${col.id}`}
                    >
                      {activeCollection === col.id ? "Collapse" : "Explore Collection"}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {activeCollection === col.id && collectionProducts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {collectionProducts.map((product, j) => (
                        <ProductCard key={product.id} product={product} index={j} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.section>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
