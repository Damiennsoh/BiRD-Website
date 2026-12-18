import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Pillars } from '@/components/home/Pillars';
import { CTASection } from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Pillars />
      <CTASection />
    </>
  );
}
