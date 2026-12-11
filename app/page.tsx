
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/features/landing/components/HeroSection";
import PlatformSection from "@/features/landing/components/PlatformSection";
import ServicesSection from "@/features/landing/components/ServicesSection";
import JourneySection from "@/features/landing/components/JourneySection";
import WhyChooseSection from "@/features/landing/components/WhyChooseSection";
import FAQSection from "@/features/landing/components/FAQSection";
import DownloadSection from "@/features/landing/components/DownloadSection";

export default function HomePage() {
  return (
    <>
      <div className="relative isolate">
        <Navbar />

        <main id="main-content">
          <HeroSection />

          <PlatformSection />

          <ServicesSection />

          <JourneySection />

          <WhyChooseSection />

          <FAQSection />

          <DownloadSection />
        </main>
      </div>

      <Footer />
    </>
  );
}
