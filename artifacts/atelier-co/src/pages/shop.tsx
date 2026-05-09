import { useState, useMemo } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { products, categories, allMaterials } from "@/data/products";
import { LOCATION_TREE } from "@/stores/locationStore";
import { formatINR } from "@/lib/formatters";
import { Slider } from "@/components/ui/slider";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
  { value: "bestseller", label: "Bestsellers" },
  { value: "rating", label: "Highest Rated" },
];

const STYLES = ["Contemporary", "Heritage", "Coastal", "Mid-Century Modern", "Natural", "Artisanal", "Wabi-Sabi", "Bohemian"];

const COLORS = [
  { name: "Ivory", hex: "#F5F0E8" },
  { name: "Stone", hex: "#C4BDB3" },
  { name: "Brass", hex: "#C6A87C" },
  { name: "Teak", hex: "#7B5E3A" },
  { name: "Charcoal", hex: "#3D3D3D" },
  { name: "Indigo", hex: "#2B4A6B" },
  { name: "Terracotta", hex: "#B5603E" },
  { name: "Forest", hex: "#2D4A3E" },
];

export default function ShopPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get("category") || "";
  const initialMaterial = params.get("material") || "";
  const initialFilter = params.get("filter") || "";

  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>(initialMaterial ? [initialMaterial] : []);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("relevance");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openFilter, setOpenFilter] = useState<string>("category");
  const [locationFilter, setLocationFilter] = useState<string>("");

  const toggleArrayFilter = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  const filtered = useMemo(() => {
    let list = [...products];

    if (initialFilter === "bestseller") list = list.filter(p => p.isBestseller);
    if (initialFilter === "new") list = list.filter(p => p.isNew);

    if (selectedCategories.length > 0) list = list.filter(p => selectedCategories.includes(p.category));
    if (selectedStyles.length > 0) list = list.filter(p => selectedStyles.some(s => p.style.toLowerCase().includes(s.toLowerCase())));
    if (selectedMaterials.length > 0) list = list.filter(p => selectedMaterials.some(m => p.materials.some(pm => pm.toLowerCase().includes(m.toLowerCase()))));
    if (selectedColors.length > 0) list = list.filter(p => p.variants.some(v => selectedColors.some(c => v.colorName.toLowerCase().includes(c.toLowerCase()))));
    if (locationFilter) list = list.filter(p => p.location.city === locationFilter || p.location.state === locationFilter);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    list = list.filter(p => p.rating >= minRating);

    switch (sort) {
      case "price-asc": return list.sort((a, b) => a.price - b.price);
      case "price-desc": return list.sort((a, b) => b.price - a.price);
      case "newest": return list.filter(p => p.isNew).concat(list.filter(p => !p.isNew));
      case "bestseller": return list.filter(p => p.isBestseller).concat(list.filter(p => !p.isBestseller));
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      default: return list;
    }
  }, [selectedCategories, selectedStyles, selectedMaterials, selectedColors, priceRange, minRating, sort, locationFilter, initialFilter]);

  const FilterSection = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
    <div className="border-b border-border">
      <button
        onClick={() => setOpenFilter(openFilter === id ? "" : id)}
        className="flex items-center justify-between w-full py-4 text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
        aria-expanded={openFilter === id}
      >
        {label}
        {openFilter === id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>
      <AnimatePresence>
        {openFilter === id && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const Sidebar = () => (
    <div className="space-y-0">
      <FilterSection id="category" label="Category">
        <div className="space-y-2">
          {categories.map(cat => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleArrayFilter(selectedCategories, setSelectedCategories, cat)}
                className="w-3.5 h-3.5 accent-foreground"
                data-testid={`filter-category-${cat}`}
              />
              <span className="text-sm group-hover:text-foreground transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection id="style" label="Style">
        <div className="space-y-2">
          {STYLES.map(style => (
            <label key={style} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedStyles.includes(style)}
                onChange={() => toggleArrayFilter(selectedStyles, setSelectedStyles, style)}
                className="w-3.5 h-3.5 accent-foreground"
              />
              <span className="text-sm">{style}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection id="material" label="Material">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {allMaterials.map(mat => (
            <label key={mat} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedMaterials.includes(mat)}
                onChange={() => toggleArrayFilter(selectedMaterials, setSelectedMaterials, mat)}
                className="w-3.5 h-3.5 accent-foreground"
              />
              <span className="text-sm">{mat}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection id="price" label="Price Range">
        <div className="px-1 space-y-4">
          <Slider
            min={0}
            max={1000000}
            step={5000}
            value={priceRange}
            onValueChange={(v) => setPriceRange(v as [number, number])}
            className="mt-2"
            data-testid="filter-price-range"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatINR(priceRange[0])}</span>
            <span>{formatINR(priceRange[1])}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection id="color" label="Colour">
        <div className="flex flex-wrap gap-2">
          {COLORS.map(color => (
            <button
              key={color.name}
              onClick={() => toggleArrayFilter(selectedColors, setSelectedColors, color.name)}
              className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColors.includes(color.name) ? "border-foreground scale-110" : "border-border"}`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
              aria-label={`Filter by ${color.name}`}
              data-testid={`filter-color-${color.name}`}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection id="location" label="Location">
        <div className="space-y-1">
          {Object.entries(LOCATION_TREE).map(([state, cities]) =>
            Object.keys(cities).map(city => (
              <button
                key={city}
                onClick={() => setLocationFilter(locationFilter === city ? "" : city)}
                className={`block text-sm w-full text-left py-1 transition-colors ${locationFilter === city ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
              >
                {city}
              </button>
            ))
          )}
        </div>
      </FilterSection>

      <FilterSection id="rating" label="Minimum Rating">
        {[4, 3, 2].map(r => (
          <label key={r} className="flex items-center gap-3 cursor-pointer mb-2">
            <input
              type="radio"
              checked={minRating === r}
              onChange={() => setMinRating(r)}
              className="w-3.5 h-3.5 accent-foreground"
            />
            <span className="text-sm">{r}+ Stars</span>
          </label>
        ))}
        {minRating > 0 && (
          <button onClick={() => setMinRating(0)} className="text-xs text-muted-foreground hover:text-foreground mt-1">
            Clear
          </button>
        )}
      </FilterSection>
    </div>
  );

  const activeFilters = selectedCategories.length + selectedStyles.length + selectedMaterials.length + selectedColors.length + (locationFilter ? 1 : 0) + (minRating > 0 ? 1 : 0);

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-2">Our Entire Collection</p>
          <h1 className="font-serif text-4xl md:text-5xl">Shop</h1>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors md:hidden"
              data-testid="button-filter-toggle"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {activeFilters > 0 && `(${activeFilters})`}
            </button>
            <span className="text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "piece" : "pieces"}</span>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-xs text-muted-foreground tracking-widest uppercase hidden sm:block">Sort</label>
            <select
              id="sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-sm border border-border bg-background px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring"
              data-testid="select-sort"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden md:block w-56 shrink-0" aria-label="Product filters">
            <Sidebar />
          </aside>

          {/* Mobile sidebar */}
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                className="fixed inset-y-0 left-0 z-50 w-80 bg-background border-r border-border overflow-y-auto p-6 md:hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-xl">Filters</h2>
                  <button onClick={() => setSidebarOpen(false)} aria-label="Close filters">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <Sidebar />
              </motion.div>
            )}
          </AnimatePresence>
          {sidebarOpen && <div className="fixed inset-0 z-40 bg-foreground/40 md:hidden" onClick={() => setSidebarOpen(false)} />}

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <p className="font-serif text-2xl mb-4">No pieces found</p>
                <p className="text-muted-foreground mb-8 text-sm">
                  We could not find any pieces matching your current filters. Try adjusting your selection.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedStyles([]);
                    setSelectedMaterials([]);
                    setSelectedColors([]);
                    setPriceRange([0, 1000000]);
                    setMinRating(0);
                    setLocationFilter("");
                  }}
                  className="bg-foreground text-background px-8 py-3 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                  data-testid="button-clear-filters"
                >
                  Clear All Filters
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
