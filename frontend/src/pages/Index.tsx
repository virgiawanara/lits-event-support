import HeroSection from "@/components/HeroSection";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import RentalPackages from "@/components/RentalPackages";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <EquipmentShowcase />
      <RentalPackages />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
