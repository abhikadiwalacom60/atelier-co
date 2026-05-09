import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { showrooms } from "@/data/showrooms";
import { whatsappLink, showroomMessage } from "@/lib/whatsapp";

const CITIES = ["All", ...new Set(showrooms.map(s => s.city))];

export default function ShowroomsPage() {
  const [selectedCity, setSelectedCity] = useState("All");

  const filtered = selectedCity === "All" ? showrooms : showrooms.filter(s => s.city === selectedCity);

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Visit Us</p>
          <h1 className="font-serif text-5xl md:text-6xl">Showrooms</h1>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Ten ateliers across India, each a destination in its own right. Come and touch, sit in, and live with the pieces before you decide.
          </p>
        </div>

        {/* City filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CITIES.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-5 py-2 text-xs tracking-widest uppercase transition-colors border ${
                selectedCity === city ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
              data-testid={`filter-city-${city}`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((showroom, i) => (
            <motion.div
              key={showroom.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              data-testid={`card-showroom-${showroom.id}`}
            >
              <div className="group">
                <Link href={`/showrooms/${showroom.id}`}>
                  <div className="relative overflow-hidden aspect-video mb-4">
                    <img
                      src={showroom.image}
                      alt={showroom.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 bg-background/90 text-foreground text-[10px] tracking-widest uppercase px-3 py-1">
                      {showroom.city}
                    </div>
                  </div>
                </Link>

                <div className="space-y-2">
                  <Link href={`/showrooms/${showroom.id}`}>
                    <h2 className="font-serif text-xl hover:text-primary transition-colors">{showroom.name}</h2>
                  </Link>
                  <div className="flex items-start gap-2 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>{showroom.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{showroom.hours}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{showroom.productSlugs.length} pieces on display</p>
                </div>

                <div className="mt-4 flex gap-3">
                  <Link href={`/showrooms/${showroom.id}`} className="flex-1 text-center border border-border py-2.5 text-xs tracking-widest uppercase hover:bg-muted transition-colors">
                    View Showroom
                  </Link>
                  <a
                    href={whatsappLink(showroomMessage(showroom))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 flex-1 bg-foreground text-background py-2.5 text-xs tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                    data-testid={`link-book-visit-${showroom.id}`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Book a Visit
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
