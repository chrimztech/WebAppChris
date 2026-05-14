import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";
import artwork5 from "@/assets/artwork-5.jpg";
import artwork6 from "@/assets/artwork-6.jpg";

const categories = ["All", "Paintings", "Sculptures", "Digital", "Photography", "Mixed Media"];

const artworks = [
  { id: 1, title: "Savanna Sunset", artist: "Mwila Chanda", price: "ZMW 4,500", medium: "Oil on Canvas", category: "Paintings", image: artwork1 },
  { id: 2, title: "Golden Heritage", artist: "Thandiwe Banda", price: "ZMW 8,200", medium: "Charcoal & Gold Leaf", category: "Mixed Media", image: artwork2 },
  { id: 3, title: "Rhythms of Tradition", artist: "Kasonde Mulenga", price: "ZMW 3,800", medium: "Acrylic on Canvas", category: "Paintings", image: artwork3 },
  { id: 4, title: "Ancestral Guardian", artist: "Bwalya Mutale", price: "ZMW 12,000", medium: "Carved Wood", category: "Sculptures", image: artwork4 },
  { id: 5, title: "Mosi-oa-Tunya", artist: "Chisanga Phiri", price: "ZMW 2,900", medium: "Watercolor", category: "Paintings", image: artwork5 },
  { id: 6, title: "Lusaka Market Life", artist: "Namwila Zulu", price: "ZMW 6,500", medium: "Mixed Media", category: "Mixed Media", image: artwork6 },
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? artworks : artworks.filter((a) => a.category === activeCategory);

  return (
    <section id="gallery" className="bg-gallery-dark py-24">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
          <p className="mb-3 font-body text-sm font-medium tracking-[0.3em] uppercase text-primary">Curated Collection</p>
          <h2 className="font-display text-4xl font-light text-foreground md:text-6xl">Featured <span className="italic text-primary">Artworks</span></h2>
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-5 py-2 font-body text-xs font-medium tracking-widest uppercase transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art, i) => (
            <motion.div key={art.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="artwork-card-hover group cursor-pointer overflow-hidden bg-card">
              <Link to={`/artwork/${art.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={art.image} alt={art.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 transition-all group-hover:opacity-100">
                    <span className="flex items-center gap-2 bg-background/90 px-4 py-2 font-body text-xs font-medium tracking-wider uppercase text-foreground backdrop-blur-sm"><Eye className="h-4 w-4" /> View</span>
                    <button className="flex h-10 w-10 items-center justify-center bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:text-primary" aria-label="Save"><Heart className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="p-5">
                  <p className="mb-1 font-body text-xs tracking-widest uppercase text-muted-foreground">{art.medium}</p>
                  <h3 className="mb-1 font-display text-xl font-medium text-foreground">{art.title}</h3>
                  <p className="mb-3 font-body text-sm text-muted-foreground">by {art.artist}</p>
                  <p className="font-display text-lg font-semibold text-primary">{art.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/gallery" className="inline-block border border-primary/40 px-10 py-4 font-body text-sm font-medium tracking-widest uppercase text-primary transition-all hover:bg-primary hover:text-primary-foreground">
            View All Artworks
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
