import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, GitCompare } from "lucide-react";
import { useCompareStore } from "@/stores/compareStore";

export default function CompareTray() {
  const { items, remove, clear, count } = useCompareStore();

  return (
    <AnimatePresence>
      {count() > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-2xl"
          aria-label="Compare tray"
        >
          <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center gap-4">
            <div className="flex items-center gap-3 flex-1 overflow-x-auto">
              <span className="text-xs text-muted-foreground tracking-widest uppercase shrink-0">Compare ({count()}/4)</span>
              {items.map((item) => (
                <div key={item.id} className="relative shrink-0" data-testid={`compare-tray-item-${item.id}`}>
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-12 h-12 object-cover border border-border"
                    loading="lazy"
                  />
                  <button
                    onClick={() => remove(item.id)}
                    className="absolute -top-1.5 -right-1.5 bg-foreground text-background rounded-full w-4 h-4 flex items-center justify-center"
                    aria-label={`Remove ${item.name} from compare`}
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
              {count() < 4 && (
                <div className="w-12 h-12 border border-dashed border-border flex items-center justify-center text-muted-foreground text-xs shrink-0">
                  +
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={clear}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase"
                data-testid="button-compare-clear"
              >
                Clear
              </button>
              <Link
                href="/compare"
                className="flex items-center gap-2 bg-foreground text-background px-4 py-2 text-xs tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                data-testid="link-compare-now"
              >
                <GitCompare className="w-3.5 h-3.5" />
                Compare Now
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
