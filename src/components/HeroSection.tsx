import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-artist.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Artist painting in golden studio light" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="relative flex min-h-screen items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-4 font-body text-sm font-medium tracking-[0.3em] uppercase text-primary">
              Zambia's Premier Art Marketplace
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mb-6 font-display text-5xl font-light leading-tight text-foreground md:text-7xl lg:text-8xl">
              Where Art<br /><span className="text-gradient-gold font-semibold italic">Comes Alive</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mb-10 max-w-lg font-body text-lg leading-relaxed text-muted-foreground">
              Discover original artwork from Zambia's finest artists. Buy, commission, and learn — all in one curated ecosystem.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="flex flex-wrap gap-4">
              <Link to="/gallery" className="group flex items-center gap-3 bg-primary px-8 py-4 font-body text-sm font-semibold tracking-widest uppercase text-primary-foreground transition-all hover:bg-gold-light">
                Explore Gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/commissions" className="flex items-center gap-3 border border-primary/30 px-8 py-4 font-body text-sm font-semibold tracking-widest uppercase text-foreground transition-all hover:border-primary hover:text-primary">
                Commission Art
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-16 flex gap-12">
              {[
                { value: "200+", label: "Artists" },
                { value: "5,000+", label: "Artworks" },
                { value: "ZMW", label: "Currency" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-primary">{stat.value}</p>
                  <p className="font-body text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
