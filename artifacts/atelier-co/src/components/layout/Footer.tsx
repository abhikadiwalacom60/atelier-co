import { Link } from "wouter";
import { Instagram, Youtube, Linkedin } from "lucide-react";
import { SiPinterest } from "react-icons/si";

const SHOP_LINKS = [
  { label: "Sofas", href: "/shop?category=Sofas" },
  { label: "Beds", href: "/shop?category=Beds" },
  { label: "Dining", href: "/shop?category=Dining" },
  { label: "Lighting", href: "/shop?category=Lighting" },
  { label: "Rugs", href: "/shop?category=Rugs" },
  { label: "Accent Chairs", href: "/shop?category=Accent+Chairs" },
  { label: "Outdoor", href: "/shop?category=Outdoor" },
  { label: "Storage", href: "/shop?category=Storage" },
];

const DISCOVER_LINKS = [
  { label: "Collections", href: "/collections" },
  { label: "Room Inspiration", href: "/inspiration" },
  { label: "Room Planner", href: "/room-planner" },
  { label: "Our Story", href: "/story" },
];

const ATELIER_LINKS = [
  { label: "Trade Program", href: "/trade" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Press & Media", href: "/press" },
  { label: "Showrooms", href: "/showrooms" },
  { label: "Inquiry", href: "/inquiry" },
];

const CITY_LINKS = [
  { label: "Mumbai", href: "/shop/Maharashtra/Mumbai" },
  { label: "Delhi", href: "/shop/Delhi/New+Delhi" },
  { label: "Bangalore", href: "/shop/Karnataka/Bangalore" },
  { label: "Pune", href: "/shop/Maharashtra/Pune" },
  { label: "Surat", href: "/shop/Gujarat/Surat" },
  { label: "Chennai", href: "/shop/Tamil+Nadu/Chennai" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      {/* Trust strip */}
      <div className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Free Delivery", sub: "On orders above ₹1,50,000" },
            { label: "5-Year Warranty", sub: "On all structural components" },
            { label: "200+ Artisan Partners", sub: "Across 22 Indian states" },
            { label: "Trade Program", sub: "Exclusive benefits for professionals" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-serif text-sm text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-4 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
        <div>
          <h4 className="font-serif text-xs tracking-widest uppercase text-muted-foreground mb-4">Shop</h4>
          <ul className="space-y-2.5">
            {SHOP_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xs tracking-widest uppercase text-muted-foreground mb-4">Discover</h4>
          <ul className="space-y-2.5">
            {DISCOVER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xs tracking-widest uppercase text-muted-foreground mb-4">Atelier</h4>
          <ul className="space-y-2.5">
            {ATELIER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xs tracking-widest uppercase text-muted-foreground mb-4">Shop by City</h4>
          <ul className="space-y-2.5">
            {CITY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-screen-xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Pinterest" className="text-muted-foreground hover:text-foreground transition-colors">
              <SiPinterest className="w-4 h-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-foreground transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          <p className="font-serif text-sm text-muted-foreground italic">Made with care in India</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="/accessibility" className="hover:text-foreground transition-colors">Accessibility</Link>
            <span>© {new Date().getFullYear()} Atelier & Co.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
