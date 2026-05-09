import { Link } from "wouter";
import { motion } from "framer-motion";
import { Trash2, MessageCircle, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCompareStore } from "@/stores/compareStore";
import { whatsappLink, bulkInquireMessage } from "@/lib/whatsapp";
import { toast } from "sonner";

export default function WishlistPage() {
  const { items, toggle, clear } = useWishlistStore();
  const compareStore = useCompareStore();

  const handleShare = () => {
    const slugs = items.map(p => p.slug).join(",");
    const url = `${window.location.origin}/wishlist?items=${slugs}`;
    navigator.clipboard.writeText(url);
    toast.success("Wishlist link copied to clipboard");
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-screen-xl mx-auto px-4 py-32 text-center">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-6">Your Wishlist</p>
          <h1 className="font-serif text-5xl mb-6">Nothing saved yet</h1>
          <p className="text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
            As you browse, save pieces that speak to you. Your wishlist is a private collection of everything you love — revisit it anytime.
          </p>
          <Link href="/shop" className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors" data-testid="link-start-exploring">
            Start Exploring <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-3">Your Collection</p>
            <h1 className="font-serif text-4xl md:text-5xl">Wishlist</h1>
            <p className="text-muted-foreground text-sm mt-2">{items.length} {items.length === 1 ? "piece" : "pieces"} saved</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleShare}
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-share-wishlist"
            >
              Share Wishlist
            </button>
            <a
              href={whatsappLink(bulkInquireMessage(items))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-foreground text-background px-6 py-3 text-xs tracking-widest uppercase hover:bg-foreground/90 transition-colors"
              data-testid="link-inquire-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Inquire All
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product, i) => (
            <div key={product.id} className="relative group" data-testid={`wishlist-item-${product.id}`}>
              <ProductCard product={product} index={i} />
              <button
                onClick={() => toggle(product)}
                className="absolute top-2 left-2 w-7 h-7 bg-background/90 border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`Remove ${product.name} from wishlist`}
                data-testid={`button-remove-wishlist-${product.id}`}
              >
                <Trash2 className="w-3 h-3 text-destructive" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <button
            onClick={() => {
              items.forEach(p => compareStore.add(p));
              toast.success("Added to compare");
            }}
            className="text-xs tracking-widest uppercase text-muted-foreground border border-border px-6 py-3 hover:border-foreground transition-colors"
          >
            Compare All
          </button>
          <button
            onClick={() => { clear(); toast.success("Wishlist cleared"); }}
            className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-clear-wishlist"
          >
            Clear Wishlist
          </button>
        </div>
      </div>
    </Layout>
  );
}
