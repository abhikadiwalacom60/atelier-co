import { Link } from "wouter";
import { motion } from "framer-motion";
import { X, MessageCircle, Plus, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useCompareStore } from "@/stores/compareStore";
import { formatINR } from "@/lib/formatters";
import { whatsappLink, bulkInquireMessage } from "@/lib/whatsapp";

export default function ComparePage() {
  const { items, remove, clear } = useCompareStore();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-screen-xl mx-auto px-4 py-32 text-center">
          <h1 className="font-serif text-5xl mb-6">Nothing to Compare</h1>
          <p className="text-muted-foreground max-w-md mx-auto mb-10">
            Add up to four pieces to compare side-by-side. Look for the compare icon on any product card or page.
          </p>
          <Link href="/shop" className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 text-sm tracking-widest uppercase" data-testid="link-browse-products">
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Layout>
    );
  }

  const allSpecKeys = [...new Set(items.flatMap(p => Object.keys(p.specs)))];

  const getSpecValue = (productId: string, key: string) => {
    const product = items.find(p => p.id === productId);
    return product?.specs[key] || "—";
  };

  const isDifferent = (key: string) => {
    const values = items.map(p => getSpecValue(p.id, key));
    return new Set(values).size > 1;
  };

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Side by Side</p>
            <h1 className="font-serif text-4xl md:text-5xl">Compare</h1>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={whatsappLink(bulkInquireMessage(items))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-foreground text-background px-6 py-3 text-xs tracking-widest uppercase"
              data-testid="link-compare-inquire"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Inquire Selected
            </a>
            <button onClick={clear} className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase" data-testid="button-compare-clear-all">
              Clear All
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Product comparison">
            <thead>
              <tr>
                <th className="w-40 text-left align-bottom pb-4 text-xs tracking-widest uppercase text-muted-foreground pr-6">Specification</th>
                {items.map(product => (
                  <th key={product.id} className="align-top pb-4 px-4 min-w-[200px] text-left">
                    <div className="relative">
                      <button
                        onClick={() => remove(product.id)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-muted border border-border flex items-center justify-center hover:bg-destructive hover:text-white transition-colors z-10"
                        aria-label={`Remove ${product.name}`}
                        data-testid={`button-remove-compare-${product.id}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <Link href={`/product/${product.slug}`}>
                        <img src={product.images[0]} alt={product.name} className="w-full aspect-square object-cover mb-3 border border-border" loading="lazy" />
                        <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                        <p className="font-serif text-base leading-snug mb-2">{product.name}</p>
                        <p className="font-medium text-sm">{formatINR(product.price)}</p>
                      </Link>
                      <a
                        href={whatsappLink(`Hello! I'm interested in the ${product.name} — could you share more details?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 flex items-center justify-center gap-2 w-full border border-border py-2 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
                      >
                        <MessageCircle className="w-3 h-3" />
                        Inquire
                      </a>
                    </div>
                  </th>
                ))}
                {items.length < 4 && (
                  <th className="align-top pb-4 px-4 min-w-[180px]">
                    <Link href="/shop" className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-border text-muted-foreground hover:border-foreground hover:text-foreground transition-colors">
                      <Plus className="w-8 h-8 mb-2" />
                      <span className="text-xs tracking-widest uppercase">Add Another</span>
                    </Link>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {/* Basic info rows */}
              {[
                { label: "Category", getValue: (p: typeof items[0]) => p.category },
                { label: "Style", getValue: (p: typeof items[0]) => p.style },
                { label: "Price", getValue: (p: typeof items[0]) => formatINR(p.price) },
                { label: "Rating", getValue: (p: typeof items[0]) => `${p.rating} / 5 (${p.reviewCount})` },
                { label: "Materials", getValue: (p: typeof items[0]) => p.materials.join(", ") },
                { label: "Origin", getValue: (p: typeof items[0]) => p.countryOfOrigin },
                { label: "Warranty", getValue: (p: typeof items[0]) => p.warranty },
                { label: "Shipping", getValue: (p: typeof items[0]) => p.shippingTime },
              ].map(row => {
                const values = items.map(p => row.getValue(p));
                const different = new Set(values).size > 1;
                return (
                  <tr key={row.label} className={`border-t border-border ${different ? "bg-primary/5" : ""}`}>
                    <td className="py-3 pr-6 text-xs text-muted-foreground tracking-widest uppercase align-top">{row.label}</td>
                    {items.map(product => (
                      <td key={product.id} className={`py-3 px-4 text-sm align-top ${different ? "font-medium" : ""}`}>
                        {row.getValue(product)}
                      </td>
                    ))}
                    {items.length < 4 && <td />}
                  </tr>
                );
              })}

              {/* Spec rows */}
              {allSpecKeys.map(key => (
                <tr key={key} className={`border-t border-border ${isDifferent(key) ? "bg-primary/5" : ""}`}>
                  <td className="py-3 pr-6 text-xs text-muted-foreground tracking-widest uppercase align-top">{key}</td>
                  {items.map(product => (
                    <td key={product.id} className={`py-3 px-4 text-sm align-top ${isDifferent(key) ? "font-medium" : ""}`}>
                      {getSpecValue(product.id, key)}
                    </td>
                  ))}
                  {items.length < 4 && <td />}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
