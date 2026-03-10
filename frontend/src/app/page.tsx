import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import InfoSection from "@/components/landing/InfoSection";
import CTASection from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Info Section (How it works) */}
      <InfoSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
