import HeroSection from '@/pages/HomePage/HeroSection';
import FeaturesSection from '@/pages/HomePage/FeaturesSection';
import ModulesSection from '@/pages/HomePage/ModulesSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="space-y-0">
        <HeroSection />
        <FeaturesSection />
        <ModulesSection />
      </main>
    </div>
  );
}
