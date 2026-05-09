import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-serif text-[120px] md:text-[180px] text-muted leading-none mb-6 select-none opacity-20">404</p>
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Page Not Found</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-6">This room does not exist</h1>
          <p className="text-muted-foreground max-w-md mx-auto mb-12 leading-relaxed">
            The page you are looking for may have moved, or perhaps it was always just a beautiful idea. Either way, there is plenty to discover.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors" data-testid="link-404-home">
              Return Home <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/shop" className="flex items-center gap-3 border border-border px-8 py-4 text-sm tracking-widest uppercase hover:border-foreground transition-colors">
              Browse Collection
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
