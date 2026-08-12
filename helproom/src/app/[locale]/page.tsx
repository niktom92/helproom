import { HeroSection } from '@/components/Landing/HeroSection';
import { HowItWorks } from '@/components/Landing/HowItWorks';
import { PricingSection } from '@/components/Landing/PricingSection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <PricingSection />
    </div>
  );
}
