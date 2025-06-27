import HeroSection from "../_components/HeroSection";
import FeaturesSection from "../_components/FeaturesSection";

export default async function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <HeroSection />
        <FeaturesSection />
      </div>
    </main>
  );
}
