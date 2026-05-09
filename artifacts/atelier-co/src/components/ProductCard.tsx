import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, GitCompare, MessageCircle, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCompareStore } from "@/stores/compareStore";
import { formatINR } from "@/lib/formatters";
import { whatsappLink, inquireMessage } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const wishlistStore = useWishlistStore();
  const compareStore = useCompareStore();
  const isWishlisted = wishlistStore.has(product.id);
  const isCompared = compareStore.has(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative"
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative overflow-hidden bg-muted aspect-[3/4]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* Skeleton */}
          {!imgLoaded && <div className="absolute inset-0 bg-muted animate-pulse" />}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="bg-foreground text-background text-[10px] tracking-widest uppercase px-2 py-0.5">New</span>
          )}
          {product.isBestseller && (
            <span className="bg-primary text-primary-foreground text-[10px] tracking-widest uppercase px-2 py-0.5">Bestseller</span>
          )}
          {product.isExclusive && (
            <span className="bg-card text-foreground text-[10px] tracking-widest uppercase px-2 py-0.5 border border-border">Exclusive</span>
          )}
          {product.isLimitedEdition && (
            <span className="bg-card text-foreground text-[10px] tracking-widest uppercase px-2 py-0.5 border border-border">Limited</span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => wishlistStore.toggle(product)}
            className={`w-8 h-8 flex items-center justify-center border border-border transition-colors ${
              isWishlisted ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => isCompared ? compareStore.remove(product.id) : compareStore.add(product)}
            className={`w-8 h-8 flex items-center justify-center border border-border transition-colors ${
              isCompared ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-muted"
            }`}
            aria-label={isCompared ? "Remove from compare" : "Add to compare"}
            data-testid={`button-compare-${product.id}`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* WhatsApp hover CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <a
            href={whatsappLink(inquireMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-background/95 backdrop-blur-sm border border-border py-2 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
            data-testid={`button-whatsapp-${product.id}`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Inquire via WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-3 space-y-1">
        {/* Color swatches */}
        {product.variants.length > 0 && (
          <div className="flex gap-1.5">
            {product.variants.slice(0, 5).map((v) => (
              <div
                key={v.id}
                className="w-3 h-3 rounded-full border border-border/50"
                style={{ backgroundColor: v.hex }}
                title={v.colorName}
              />
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground tracking-wider uppercase">{product.brand}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-base text-foreground hover:text-primary transition-colors leading-snug" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-medium text-foreground text-sm" data-testid={`text-price-${product.id}`}>
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">{formatINR(product.originalPrice)}</span>
            )}
          </div>

          <div className="flex items-center gap-1" aria-label={`Rating: ${product.rating} out of 5`}>
            <Star className="w-3 h-3 fill-primary text-primary" />
            <span className="text-xs text-muted-foreground">{product.rating} ({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
