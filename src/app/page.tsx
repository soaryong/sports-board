import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import AppsShowcase from "@/components/landing/AppsShowcase";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="landing-shell">
        <HeroSection />
        <ProblemSection />
        <AppsShowcase />
        <FeaturesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
