import { useState, useEffect } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Package, Tag, MapPin, BookOpen } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { showrooms } from "@/data/showrooms";
import { useLocation } from "wouter";

const PAGES = [
  { label: "Shop All", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Room Inspiration", href: "/inspiration" },
  { label: "Room Planner", href: "/room-planner" },
  { label: "Showrooms", href: "/showrooms" },
  { label: "Our Story", href: "/story" },
  { label: "Trade Program", href: "/trade" },
  { label: "Gift Cards", href: "/gift-cards" },
];

export default function SearchPalette() {
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("atelier-recent-searches") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  const filteredProducts = query.length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5)
    : [];

  const filteredCollections = query.length > 1
    ? collections.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : [];

  const filteredShowrooms = query.length > 1
    ? showrooms.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.city.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : [];

  const filteredPages = query.length > 1
    ? PAGES.filter(p => p.label.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSelect = (href: string, label: string) => {
    setLocation(href);
    setSearchOpen(false);
    const updated = [label, ...recentSearches.filter(r => r !== label)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("atelier-recent-searches", JSON.stringify(updated));
  };

  const hasResults = filteredProducts.length > 0 || filteredCollections.length > 0 || filteredShowrooms.length > 0 || filteredPages.length > 0;

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            className="fixed top-[20vh] left-1/2 -translate-x-1/2 z-[70] w-full max-w-xl px-4"
          >
            <Command className="bg-card border border-border shadow-2xl overflow-hidden" shouldFilter={false}>
              <div className="flex items-center border-b border-border px-4 gap-3">
                <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                <Command.Input
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search products, collections, showrooms..."
                  className="flex-1 py-4 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  autoFocus
                  data-testid="input-search"
                />
                <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                {query.length === 0 && recentSearches.length > 0 && (
                  <Command.Group heading={<span className="text-[10px] tracking-widest text-muted-foreground uppercase px-2 py-1 block">Recent Searches</span>}>
                    {recentSearches.map((s) => (
                      <Command.Item
                        key={s}
                        value={s}
                        onSelect={() => setQuery(s)}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground cursor-pointer rounded hover:bg-muted"
                      >
                        <Search className="w-3.5 h-3.5 shrink-0" />
                        {s}
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {filteredProducts.length > 0 && (
                  <Command.Group heading={<span className="text-[10px] tracking-widest text-muted-foreground uppercase px-2 py-1 block">Products</span>}>
                    {filteredProducts.map((p) => (
                      <Command.Item
                        key={p.id}
                        value={p.name}
                        onSelect={() => handleSelect(`/product/${p.slug}`, p.name)}
                        className="flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-muted"
                        data-testid={`search-result-product-${p.id}`}
                      >
                        <img src={p.images[0]} alt={p.name} className="w-9 h-9 object-cover shrink-0 border border-border" loading="lazy" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.brand} · {p.category}</p>
                        </div>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {filteredCollections.length > 0 && (
                  <Command.Group heading={<span className="text-[10px] tracking-widest text-muted-foreground uppercase px-2 py-1 block">Collections</span>}>
                    {filteredCollections.map((c) => (
                      <Command.Item
                        key={c.id}
                        value={c.name}
                        onSelect={() => handleSelect(`/collections`, c.name)}
                        className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded hover:bg-muted"
                      >
                        <Tag className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-sm">{c.name}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {filteredShowrooms.length > 0 && (
                  <Command.Group heading={<span className="text-[10px] tracking-widest text-muted-foreground uppercase px-2 py-1 block">Showrooms</span>}>
                    {filteredShowrooms.map((s) => (
                      <Command.Item
                        key={s.id}
                        value={s.name}
                        onSelect={() => handleSelect(`/showrooms/${s.id}`, s.name)}
                        className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded hover:bg-muted"
                      >
                        <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                        <div>
                          <p className="text-sm">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.city}</p>
                        </div>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {filteredPages.length > 0 && (
                  <Command.Group heading={<span className="text-[10px] tracking-widest text-muted-foreground uppercase px-2 py-1 block">Pages</span>}>
                    {filteredPages.map((p) => (
                      <Command.Item
                        key={p.href}
                        value={p.label}
                        onSelect={() => handleSelect(p.href, p.label)}
                        className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded hover:bg-muted"
                      >
                        <BookOpen className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-sm">{p.label}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {query.length > 1 && !hasResults && (
                  <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                    No results for &ldquo;{query}&rdquo;<br />
                    <span className="text-xs mt-1 block">Try searching for a product, material, or city</span>
                  </Command.Empty>
                )}
              </Command.List>

              <div className="border-t border-border px-4 py-2 flex items-center gap-4 text-xs text-muted-foreground">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
