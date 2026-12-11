import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAreSection from "@/components/WhoWeAreSection";
import FocusAreasSection from "@/components/FocusAreasSection";
import ProjectsSection from "@/components/ProjectsSection";
import NewsAndEventsSection from "@/components/NewsAndEventsSection";
import PartnersGridSection from "@/components/PartnersGridSection";
import ClosingCtaSection from "@/components/ClosingCtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <Hero />
      <WhoWeAreSection />
      <FocusAreasSection />
      <ProjectsSection />
      <NewsAndEventsSection />
      <PartnersGridSection />
      <ClosingCtaSection />
      <Footer />
    </div>
  );
}