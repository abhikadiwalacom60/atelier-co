import { Link, useLocation } from "wouter";
import { Home, ShoppingBag, Search, Heart, Menu } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useWishlistStore } from "@/stores/wishlistStore";

const tabs = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Search", href: "#", icon: Search, action: "search" },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Menu", href: "#", icon: Menu, action: "menu" },
];

export default function MobileBottomNav() {
  const [location] = useLocation();
  const { setSearchOpen, setMobileNavOpen, mobileNavOpen } = useUIStore();
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background border-t border-border" aria-label="Mobile navigation">
      <div className="flex items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.href !== "#" && location === tab.href;

          const handleClick = () => {
            if (tab.action === "search") setSearchOpen(true);
            if (tab.action === "menu") setMobileNavOpen(!mobileNavOpen);
          };

          if (tab.action) {
            return (
              <button
                key={tab.label}
                onClick={handleClick}
                className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-xs transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
                data-testid={`button-mobile-nav-${tab.label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-xs transition-colors relative ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`}
              data-testid={`link-mobile-nav-${tab.label.toLowerCase()}`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {tab.label === "Wishlist" && wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
