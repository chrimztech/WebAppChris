import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork6 from "@/assets/artwork-6.jpg";

const artists = [
  { id: 1, name: "Thandiwe Banda", specialty: "Charcoal & Gold Leaf Portraiture", rating: 4.9, works: 47, sold: 132, image: artwork2, bio: "Known for breathtaking portraits that blend traditional Zambian identity with contemporary mixed media techniques." },
  { id: 3, name: "Namwila Zulu", specialty: "Urban Mixed Media", rating: 4.8, works: 63, sold: 98, image: artwork6, bio: "Captures the vibrant energy of Lusaka's streets through textured collage and bold color palettes." },
];

const ArtistSpotlight = () => {
  return (
    <section id="artists" className="bg-background py-24">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
          <p className="mb-3 font-body text-sm font-medium tracking-[0.3em] uppercase text-primary">Meet the Creators</p>
          <h2 className="font-display text-4xl font-light text-foreground md:text-6xl">Featured <span className="italic text-primary">Artists</span></h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {artists.map((artist, i) => (
            <motion.div key={artist.name} initial={{ opacity: 0, x: i === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="group flex flex-col overflow-hidden border border-border/50 bg-card transition-all hover:border-primary/30 md:flex-row">
              <div className="aspect-square w-full overflow-hidden md:w-2/5">
                <img src={artist.image} alt={artist.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-center p-8">
                <p className="mb-2 font-body text-xs tracking-widest uppercase text-primary">{artist.specialty}</p>
                <h3 className="mb-3 font-display text-3xl font-medium text-foreground">{artist.name}</h3>
                <p className="mb-5 font-body text-sm leading-relaxed text-muted-foreground">{artist.bio}</p>
                <div className="mb-6 flex items-center gap-6">
                  <div className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" /><span className="font-body text-sm font-medium text-foreground">{artist.rating}</span></div>
                  <div><span className="font-body text-sm font-medium text-foreground">{artist.works}</span><span className="ml-1 font-body text-xs text-muted-foreground">works</span></div>
                  <div><span className="font-body text-sm font-medium text-foreground">{artist.sold}</span><span className="ml-1 font-body text-xs text-muted-foreground">sold</span></div>
                </div>
                <Link to={`/artist/${artist.id}`} className="group/link inline-flex items-center gap-2 font-body text-sm font-medium tracking-wider uppercase text-primary transition-colors">
                  View Portfolio <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/artists" className="inline-block border border-primary/40 px-10 py-4 font-body text-sm font-medium tracking-widest uppercase text-primary transition-all hover:bg-primary hover:text-primary-foreground">
            View All Artists
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ArtistSpotlight;
