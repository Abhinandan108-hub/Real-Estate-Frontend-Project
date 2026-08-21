import HeroSection from "./components/HeroSection";
import PropertySearch from "./components/PropertySearch";
import ServicesSection from "./components/ServicesSection";
import PropertiesCarousel from "./components/PropertiesCarousel";
import AgentsSection from "./components/AgentsSection";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <div className="relative font-[Poppins,sans-serif] overflow-x-hidden">
      <HeroSection />
      <PropertySearch />
      <ServicesSection />
      <PropertiesCarousel />
      <AgentsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}

export default App;
