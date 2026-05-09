import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, GitCompare, Share2, MessageCircle, Star, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { getProductBySlug, products } from "@/data/products";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCompareStore } from "@/stores/compareStore";
import { useRecentlyViewedStore } from "@/stores/recentlyViewedStore";
import { formatINR } from "@/lib/formatters";
import { whatsappLink, inquireMessage } from "@/lib/whatsapp";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const reviewSchema = z.object({
  author: z.string().min(2, "Name must be at least 2 characters"),
  rating: z.number().min(1).max(5),
  body: z.string().min(10, "Review must be at least 10 characters"),
});

type ReviewForm = z.infer<typeof reviewSchema>;

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0] || null);
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const wishlistStore = useWishlistStore();
  const compareStore = useCompareStore();
  const addView = useRecentlyViewedStore(s => s.addView);
  const recentlyViewed = useRecentlyViewedStore(s => s.items);
  const isWishlisted = product ? wishlistStore.has(product.id) : false;
  const isCompared = product ? compareStore.has(product.id) : false;

  useEffect(() => {
    if (product) addView(product);
  }, [product, addView]);

  const form = useForm<ReviewForm>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { author: "", rating: 5, body: "" },
  });

  if (!product) {
    return (
      <Layout>
        <div className="max-w-screen-xl mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground">
            Return to Shop
          </Link>
        </div>
      </Layout>
    );
  }

  const currentPrice = selectedVariant?.price || product.price;
  const pairedProducts = products.filter(p => product.pairsWith.includes(p.slug));
  const recentlyViewedFiltered = recentlyViewed.filter(p => p.id !== product.id).slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard");
  };

  const onReviewSubmit = (data: ReviewForm) => {
    toast.success("Thank you for your review! It will be published after verification.");
    form.reset();
  };

  const stockBadge = () => {
    const stock = selectedVariant?.stock || 0;
    if (stock === 0) return <span className="text-xs tracking-widest uppercase text-muted-foreground">Made to Order</span>;
    if (stock <= 3) return <span className="text-xs tracking-widest uppercase text-amber-600">Limited — {stock} remaining</span>;
    return <span className="text-xs tracking-widest uppercase text-green-600">In Stock</span>;
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 py-3 text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-foreground transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative overflow-hidden aspect-square bg-muted group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={product.images[activeImage]}
                  alt={`${product.name} — view ${activeImage + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
              </AnimatePresence>
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage(Math.max(0, activeImage - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveImage(Math.min(product.images.length - 1, activeImage + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 w-16 h-16 overflow-hidden border-2 transition-all ${activeImage === i ? "border-foreground" : "border-transparent"}`}
                  aria-label={`View image ${i + 1}`}
                  data-testid={`button-gallery-thumb-${i}`}
                >
                  <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">{product.brand}</p>
                <h1 className="font-serif text-3xl md:text-4xl leading-tight" data-testid="text-product-name">{product.name}</h1>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-medium" data-testid="text-product-price">{formatINR(currentPrice)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">{formatINR(product.originalPrice)}</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"}`} />
                  ))}
                  <span className="text-xs text-muted-foreground">({product.reviewCount} reviews)</span>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div className="space-y-4">
                  {/* Color */}
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2.5">
                      Colour: <span className="text-foreground">{selectedVariant?.colorName}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.filter((v, i, arr) => arr.findIndex(x => x.colorName === v.colorName) === i).map(v => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${selectedVariant?.colorName === v.colorName ? "border-foreground scale-110" : "border-border hover:border-foreground/50"}`}
                          style={{ backgroundColor: v.hex }}
                          title={v.colorName}
                          aria-label={`Select ${v.colorName}`}
                          data-testid={`button-variant-color-${v.id}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Size */}
                  {product.variants.some(v => v.size) && (
                    <div>
                      <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2.5">Size</p>
                      <div className="flex flex-wrap gap-2">
                        {product.variants.filter(v => v.size).map(v => (
                          <button
                            key={v.id}
                            onClick={() => setSelectedVariant(v)}
                            className={`px-4 py-2 text-xs border transition-all ${selectedVariant?.id === v.id ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}
                            data-testid={`button-variant-size-${v.id}`}
                          >
                            {v.size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-3">
                {stockBadge()}
                <span className="text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">Delivery in {selectedVariant?.leadTime || product.shippingTime}</span>
              </div>

              {/* Qty */}
              <div className="flex items-center gap-3">
                <p className="text-xs tracking-widest uppercase text-muted-foreground">Quantity</p>
                <div className="flex items-center border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors" aria-label="Decrease quantity">−</button>
                  <span className="w-10 text-center text-sm" data-testid="text-quantity">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors" aria-label="Increase quantity">+</button>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <a
                  href={whatsappLink(inquireMessage(product, selectedVariant, qty))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-foreground text-background py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                  data-testid="link-whatsapp-inquire"
                >
                  <MessageCircle className="w-4 h-4" />
                  Inquire on WhatsApp
                </a>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => { wishlistStore.toggle(product); toast(isWishlisted ? "Removed from wishlist" : "Added to wishlist"); }}
                    className={`flex items-center justify-center gap-2 py-3 border text-xs tracking-widest uppercase transition-colors ${isWishlisted ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}
                    data-testid="button-wishlist-toggle"
                  >
                    <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
                    <span className="hidden sm:inline">Wishlist</span>
                  </button>
                  <button
                    onClick={() => { isCompared ? compareStore.remove(product.id) : compareStore.add(product); }}
                    className={`flex items-center justify-center gap-2 py-3 border text-xs tracking-widest uppercase transition-colors ${isCompared ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}
                    data-testid="button-compare-toggle"
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Compare</span>
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 py-3 border border-border text-xs tracking-widest uppercase hover:border-foreground transition-colors"
                    data-testid="button-share"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Share</span>
                  </button>
                </div>
              </div>

              {/* Key info */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border text-xs text-muted-foreground">
                <div><span className="text-foreground">Designer</span><br />{product.designer}</div>
                <div><span className="text-foreground">Origin</span><br />{product.countryOfOrigin}</div>
                <div><span className="text-foreground">Warranty</span><br />{product.warranty}</div>
                <div><span className="text-foreground">Shipping</span><br />{product.shippingTime}</div>
              </div>

              {/* Accordions */}
              <Accordion type="single" collapsible className="border-t border-border">
                {[
                  { id: "delivery", title: "Delivery & Shipping", content: `Estimated delivery: ${product.shippingTime}. All deliveries are white-glove service — our team will call to schedule installation. Free delivery on orders above ₹1,50,000.` },
                  { id: "care", title: "Care Instructions", content: product.careInstructions.join(" · ") },
                  { id: "warranty", title: "Warranty", content: product.warranty + ". Our warranty covers all structural defects and manufacturing faults. Contact us via WhatsApp for any warranty claims." },
                  ...(product.sustainabilityNote ? [{ id: "sustainability", title: "Sustainability", content: product.sustainabilityNote }] : []),
                  { id: "returns", title: "Return Policy", content: "We accept returns within 14 days of delivery for items in original condition. Custom and bespoke orders are non-returnable. Contact us via WhatsApp to initiate a return." },
                ].map(item => (
                  <AccordionItem key={item.id} value={item.id} className="border-b-0 border-t border-border">
                    <AccordionTrigger className="text-xs tracking-widest uppercase text-muted-foreground py-4 hover:no-underline hover:text-foreground">
                      {item.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-20">
          <Tabs defaultValue="story">
            <TabsList className="border-b border-border w-full justify-start rounded-none bg-transparent h-auto p-0 gap-8">
              {["story", "specs", "reviews", "faq"].map(tab => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent pb-3 text-xs tracking-widest uppercase text-muted-foreground data-[state=active]:text-foreground"
                >
                  {tab === "faq" ? "FAQ" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="story" className="pt-10">
              {product.designerNote && (
                <blockquote className="border-l-2 border-primary pl-6 mb-8">
                  <p className="font-serif text-xl italic text-muted-foreground leading-relaxed">&ldquo;{product.designerNote}&rdquo;</p>
                  <footer className="mt-3 text-xs tracking-widest uppercase text-muted-foreground">— {product.designer}</footer>
                </blockquote>
              )}
              <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">{product.longDescription}</p>
              <div className="grid md:grid-cols-2 gap-8 mt-10">
                <div>
                  <h3 className="font-serif text-lg mb-4">Features</h3>
                  <ul className="space-y-2">
                    {product.features.map(f => (
                      <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-lg mb-4">In the Box</h3>
                  <ul className="space-y-2">
                    {product.inTheBox.map(item => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-border mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="specs" className="pt-10">
              <div className="max-w-lg">
                <table className="w-full text-sm" aria-label="Product specifications">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key} className="border-b border-border">
                        <td className="py-3 pr-8 text-muted-foreground font-medium text-xs tracking-wider uppercase w-1/3">{key}</td>
                        <td className="py-3 text-foreground">{value}</td>
                      </tr>
                    ))}
                    <tr className="border-b border-border">
                      <td className="py-3 pr-8 text-muted-foreground font-medium text-xs tracking-wider uppercase">Materials</td>
                      <td className="py-3 text-foreground">{product.materials.join(", ")}</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-8 text-muted-foreground font-medium text-xs tracking-wider uppercase">Origin</td>
                      <td className="py-3 text-foreground">{product.countryOfOrigin}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="pt-10">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="flex items-baseline gap-4 mb-8">
                    <span className="font-serif text-5xl">{product.rating}</span>
                    <div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"}`} />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Based on {product.reviewCount} reviews</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {product.reviews.map(review => (
                      <div key={review.id} className="border-b border-border pb-6" data-testid={`review-${review.id}`}>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < review.rating ? "fill-primary text-primary" : "text-border"}`} />
                            ))}
                          </div>
                          {review.verified && <span className="text-[10px] tracking-widest uppercase text-green-600">Verified Purchase</span>}
                        </div>
                        <p className="text-sm text-foreground leading-relaxed mb-3">{review.body}</p>
                        <p className="text-xs text-muted-foreground">{review.author} · {review.date}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl mb-6">Write a Review</h3>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onReviewSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Your full name" data-testid="input-review-author" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div>
                        <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Rating</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map(r => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => { setReviewRating(r); form.setValue("rating", r); }}
                              aria-label={`Rate ${r} stars`}
                            >
                              <Star className={`w-6 h-6 transition-colors ${r <= reviewRating ? "fill-primary text-primary" : "text-border"}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <FormField
                        control={form.control}
                        name="body"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Review</FormLabel>
                            <FormControl>
                              <Textarea {...field} placeholder="Share your experience with this piece..." rows={4} data-testid="input-review-body" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-review">
                        Submit Review
                      </Button>
                    </form>
                  </Form>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="faq" className="pt-10 max-w-2xl">
              <Accordion type="single" collapsible>
                {product.faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left font-medium text-sm hover:no-underline">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        {/* Pairs well with */}
        {pairedProducts.length > 0 && (
          <section className="mt-24" aria-label="Pairs well with">
            <h2 className="font-serif text-3xl mb-10">Pairs Well With</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {pairedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Recently viewed */}
        {recentlyViewedFiltered.length > 0 && (
          <section className="mt-24" aria-label="Recently viewed">
            <h2 className="font-serif text-3xl mb-10">Recently Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {recentlyViewedFiltered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky mobile bar */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-background/95 backdrop-blur-sm border-t border-border p-3 flex items-center gap-3 md:hidden">
        <img src={product.images[0]} alt="" className="w-10 h-10 object-cover border border-border shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate">{product.name}</p>
          <p className="text-xs text-muted-foreground">{formatINR(currentPrice)}</p>
        </div>
        <a
          href={whatsappLink(inquireMessage(product, selectedVariant, qty))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-foreground text-background px-4 py-2.5 text-xs tracking-widest uppercase shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Inquire
        </a>
      </div>
    </Layout>
  );
}
