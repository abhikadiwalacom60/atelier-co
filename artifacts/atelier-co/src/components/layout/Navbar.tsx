import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, GitCompare, MessageCircle, Sun, Moon, Menu, X, MapPin, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCompareStore } from "@/stores/compareStore";
import { useUIStore } from "@/stores/uiStore";
import { useLocationStore, LOCATION_TREE } from "@/stores/locationStore";
import { whatsappLink } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Showrooms", href: "/showrooms" },
  { label: "Our Story", href: "/story" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const [, setLocation] = useLocation();
  const wishlistItems = useWishlistStore((s) => s.items);
  const compareCount = useCompareStore((s) => s.items.length);
  const { setSearchOpen, setMobileNavOpen, mobileNavOpen } = useUIStore();
  const locationStore = useLocationStore();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setSearchOpen]);

  const handleLocationSelect = (state: string, city: string, suburb: string | null) => {
    locationStore.setLocation(state, city, suburb);
    setLocationOpen(false);
    setSelectedState(null);
    setSelectedCity(null);
  };

  const locationLabel = locationStore.suburb || locationStore.city || locationStore.state || "Select Location";

  return (
    <>
      {/* Announcement marquee */}
      <div className="bg-foreground text-background text-xs tracking-widest overflow-hidden h-8 flex items-center">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex gap-12">
              <span>FREE DELIVERY ABOVE ₹1,50,000</span>
              <span>·</span>
              <span>5-YEAR STRUCTURAL WARRANTY</span>
              <span>·</span>
              <span>200+ ARTISAN PARTNERS ACROSS INDIA</span>
              <span>·</span>
              <span>TRADE PROGRAM AVAILABLE</span>
              <span>·</span>
              <span>ALL PURCHASES VIA WHATSAPP INQUIRY</span>
              <span>·</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Location bar */}
      <div className="border-b border-border bg-background/90 backdrop-blur-sm relative z-40">
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between h-9">
          <div className="relative">
            <button
              onClick={() => setLocationOpen(!locationOpen)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-location-picker"
              aria-label="Select location"
            >
              <MapPin className="w-3 h-3" />
              <span className="tracking-wider uppercase">{locationLabel}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            <AnimatePresence>
              {locationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute top-full left-0 mt-2 bg-card border border-border shadow-lg z-50 min-w-[200px]"
                >
                  {!selectedState ? (
                    <div>
                      <div className="px-4 py-2 text-xs text-muted-foreground border-b border-border uppercase tracking-wider">Select State</div>
                      {Object.keys(LOCATION_TREE).map((state) => (
                        <button
                          key={state}
                          onClick={() => setSelectedState(state)}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                        >
                          {state}
                        </button>
                      ))}
                      {locationStore.state && (
                        <button
                          onClick={() => { locationStore.clearLocation(); setLocationOpen(false); }}
                          className="w-full text-left px-4 py-2.5 text-xs text-muted-foreground border-t border-border hover:bg-muted transition-colors"
                        >
                          Clear selection
                        </button>
                      )}
                    </div>
                  ) : !selectedCity ? (
                    <div>
                      <button onClick={() => setSelectedState(null)} className="flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground border-b border-border w-full">
                        ← {selectedState}
                      </button>
                      {Object.keys(LOCATION_TREE[selectedState] || {}).map((city) => (
                        <button
                          key={city}
                          onClick={() => setSelectedCity(city)}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div>
                      <button onClick={() => setSelectedCity(null)} className="flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground border-b border-border w-full">
                        ← {selectedCity}
                      </button>
                      <button
                        onClick={() => handleLocationSelect(selectedState, selectedCity, null)}
                        className="w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                      >
                        All of {selectedCity}
                      </button>
                      {(LOCATION_TREE[selectedState]?.[selectedCity] || []).map((suburb) => (
                        <button
                          key={suburb}
                          onClick={() => handleLocationSelect(selectedState, selectedCity, suburb)}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                        >
                          {suburb}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="text-xs text-muted-foreground tracking-widest hidden sm:block">INDIA'S FINEST HOME INTERIORS</div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-background"
        } border-b border-border`}
      >
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            <span className="font-serif text-xl tracking-[0.2em] text-foreground whitespace-nowrap" data-testid="link-logo">
              ATELIER & CO.
            </span>
          </Link>

          {/* Right nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 ml-auto md:ml-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Search (Cmd+K)"
              data-testid="button-search"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link href="/compare" className="relative p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Compare">
              <GitCompare className="w-4 h-4" />
              {compareCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center" data-testid="badge-compare-count">
                  {compareCount}
                </span>
              )}
            </Link>

            <Link href="/wishlist" className="relative p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Wishlist">
              <Heart className="w-4 h-4" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center" data-testid="badge-wishlist-count">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <a
              href={whatsappLink("Hello! I'd like to learn more about Atelier & Co.")}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
              aria-label="Contact via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle dark mode"
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors md:hidden"
              aria-label="Toggle navigation menu"
              data-testid="button-mobile-menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background pt-[calc(8rem)] px-8 flex flex-col gap-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="font-serif text-3xl text-foreground border-b border-border pb-4"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/room-planner" onClick={() => setMobileNavOpen(false)} className="font-serif text-3xl text-foreground border-b border-border pb-4">
              Room Planner
            </Link>
            <Link href="/trade" onClick={() => setMobileNavOpen(false)} className="text-sm text-muted-foreground tracking-widest uppercase mt-4">
              Trade Program
            </Link>
            <Link href="/contact" onClick={() => setMobileNavOpen(false)} className="text-sm text-muted-foreground tracking-widest uppercase">
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close location */}
      {locationOpen && (
        <div className="fixed inset-0 z-30" onClick={() => { setLocationOpen(false); setSelectedState(null); setSelectedCity(null); }} />
      )}
    </>
  );
}
