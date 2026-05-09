import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomNav from "./MobileBottomNav";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CompareTray from "@/components/CompareTray";
import SearchPalette from "@/components/SearchPalette";
import ScrollToTop from "@/components/ScrollToTop";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-primary text-primary-foreground px-4 py-2 text-sm">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="min-h-screen pb-16 md:pb-0">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CompareTray />
      <SearchPalette />
      <MobileBottomNav />
    </>
  );
}
