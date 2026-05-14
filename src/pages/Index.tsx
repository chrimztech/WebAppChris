import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";
import ArtistSpotlight from "@/components/ArtistSpotlight";
import ClassesSection from "@/components/ClassesSection";
import CommissionCTA from "@/components/CommissionCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <GallerySection />
      <ArtistSpotlight />
      <ClassesSection />
      <CommissionCTA />
      <Footer />
    </div>
  );
};

export default Index;
