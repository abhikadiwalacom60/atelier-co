import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { whatsappLink, roomPlannerMessage } from "@/lib/whatsapp";

const STEPS = [
  {
    id: "room",
    title: "Which room are you designing?",
    options: [
      { value: "living", label: "Living Room", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
      { value: "bedroom", label: "Bedroom", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
      { value: "dining", label: "Dining Room", image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400&q=80" },
      { value: "study", label: "Study / Library", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80" },
      { value: "outdoor", label: "Outdoor", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80" },
    ],
  },
  {
    id: "style",
    title: "What aesthetic speaks to you?",
    options: [
      { value: "contemporary", label: "Contemporary", image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=400&q=80" },
      { value: "heritage", label: "Heritage Indian", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80" },
      { value: "coastal", label: "Coastal Natural", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&q=80" },
      { value: "artisan", label: "Artisanal Craft", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" },
      { value: "editorial", label: "Editorial Luxury", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80" },
    ],
  },
  {
    id: "mood",
    title: "Choose your colour mood",
    options: [
      { value: "warm", label: "Warm Neutrals", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80" },
      { value: "cool", label: "Cool Greiges", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
      { value: "bold", label: "Bold & Dark", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80" },
      { value: "natural", label: "Natural Earthy", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&q=80" },
      { value: "white", label: "White & Airy", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
    ],
  },
  {
    id: "budget",
    title: "What is your total budget?",
    options: [
      { value: "100000-300000", label: "₹1L – ₹3L", image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=400&q=80" },
      { value: "300000-700000", label: "₹3L – ₹7L", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
      { value: "700000-1500000", label: "₹7L – ₹15L", image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400&q=80" },
      { value: "1500000+", label: "₹15L+", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
    ],
  },
  {
    id: "priority",
    title: "What must the room have?",
    options: [
      { value: "sofa", label: "A Statement Sofa" },
      { value: "rug", label: "A Defining Rug" },
      { value: "lighting", label: "Signature Lighting" },
      { value: "bed", label: "A Luxurious Bed" },
      { value: "dining", label: "A Dining Set" },
      { value: "art", label: "Wall Art & Decor" },
    ],
    multi: true,
  },
];

const STYLE_LABELS: Record<string, string> = {
  contemporary: "The Contemporary Collector",
  heritage: "The Heritage Connoisseur",
  coastal: "The Natural Minimalist",
  artisan: "The Craft Appreciator",
  editorial: "The Editorial Purist",
};

export default function RoomPlannerPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [completed, setCompleted] = useState(false);

  const currentStep = STEPS[step];
  const isMulti = (currentStep as any).multi;

  const handleSelect = (value: string) => {
    if (isMulti) {
      const current = (answers[currentStep.id] as string[]) || [];
      const updated = current.includes(value) ? current.filter(v => v !== value) : [...current, value];
      setAnswers({ ...answers, [currentStep.id]: updated });
    } else {
      setAnswers({ ...answers, [currentStep.id]: value });
      setTimeout(() => {
        if (step < STEPS.length - 1) setStep(step + 1);
        else setCompleted(true);
      }, 400);
    }
  };

  const isSelected = (value: string) => {
    const ans = answers[currentStep.id];
    if (Array.isArray(ans)) return ans.includes(value);
    return ans === value;
  };

  const getRecommendations = () => {
    const budget = (answers.budget as string) || "300000-700000";
    const [min, max] = budget.includes("+") ? [1500000, Infinity] : budget.split("-").map(Number);
    const style = (answers.style as string) || "contemporary";
    const room = (answers.room as string) || "living";

    const roomCategoryMap: Record<string, string[]> = {
      living: ["Sofas", "Rugs", "Lighting", "Accent Chairs", "Side Tables"],
      bedroom: ["Beds", "Lighting", "Rugs", "Storage"],
      dining: ["Dining", "Lighting", "Rugs"],
      study: ["Storage", "Accent Chairs", "Lighting", "Side Tables"],
      outdoor: ["Outdoor", "Rugs"],
    };

    const relevantCategories = roomCategoryMap[room] || roomCategoryMap.living;

    return products
      .filter(p => {
        const inBudget = p.price >= min && p.price <= max;
        const inCategory = relevantCategories.some(cat => p.category === cat);
        return inBudget && inCategory;
      })
      .slice(0, 8);
  };

  const recommendations = completed ? getRecommendations() : [];
  const styleLabel = STYLE_LABELS[(answers.style as string) || "contemporary"] || "The Discerning Collector";

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Personalised Curation</p>
          <h1 className="font-serif text-5xl md:text-6xl">Room Style Quiz</h1>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Five questions. A perfectly curated moodboard matched to your space, style, and budget.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              {/* Progress */}
              <div className="flex gap-2 mb-10">
                {STEPS.map((_, i) => (
                  <div key={i} className={`h-0.5 flex-1 transition-colors duration-300 ${i <= step ? "bg-foreground" : "bg-border"}`} />
                ))}
              </div>

              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Step {step + 1} of {STEPS.length}</p>
              <h2 className="font-serif text-3xl mb-10">{currentStep.title}</h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {currentStep.options.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`relative overflow-hidden border-2 transition-all duration-300 ${
                      isSelected(option.value) ? "border-foreground" : "border-border hover:border-foreground/50"
                    }`}
                    data-testid={`quiz-option-${option.value}`}
                  >
                    {(option as any).image ? (
                      <>
                        <img src={(option as any).image} alt={option.label} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                        <div className={`absolute inset-0 transition-colors ${isSelected(option.value) ? "bg-foreground/40" : "bg-foreground/10"}`} />
                        <div className="absolute inset-0 flex items-end p-4">
                          <span className="font-serif text-base text-background">{option.label}</span>
                        </div>
                        {isSelected(option.value) && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-background rounded-full flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 text-foreground" />
                          </div>
                        )}
                      </>
                    ) : (
                      <div className={`p-6 text-center transition-colors ${isSelected(option.value) ? "bg-foreground text-background" : "bg-card text-foreground"}`}>
                        <span className="font-serif text-lg">{option.label}</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {isMulti && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setCompleted(true)}
                    className="flex items-center gap-3 bg-foreground text-background px-10 py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                    data-testid="button-quiz-complete"
                  >
                    See My Moodboard <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Result header */}
              <div className="max-w-2xl mx-auto text-center mb-16">
                <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Your Style Profile</p>
                <div className="inline-block border border-primary px-8 py-4 mb-8">
                  <p className="font-serif text-3xl text-primary">{styleLabel}</p>
                </div>
                <p className="text-muted-foreground">
                  Based on your selections, we have curated a collection of pieces that speak to your aesthetic and fit within your budget. These are our considered recommendations.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
                {recommendations.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={whatsappLink(roomPlannerMessage(answers, recommendations))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-foreground text-background px-10 py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                  data-testid="link-room-planner-whatsapp"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuss with Our Team
                </a>
                <button
                  onClick={() => { setStep(0); setAnswers({}); setCompleted(false); }}
                  className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border border-border px-8 py-4"
                  data-testid="button-retake-quiz"
                >
                  Retake Quiz
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
