import Hero from '@/sections/Hero';
import AboutSection from '@/sections/AboutSection';
import VisionMissionSection from '@/sections/VisionMissionSection';
import SolutionsSection from '@/sections/SolutionsSection';
import ClientsSection from '@/sections/ClientsSection';
import ClosingCTA from '@/sections/ClosingCTA';
import { useSeo } from '@/hooks/useSeo';

export default function HomePage() {
  useSeo(
    'Cre8tiveX Solutions — Your Vision. Our Solutions.',
    'Cre8tiveX Solutions is a creative, digital and technology-based solutions company helping businesses build strong identities, meaningful digital experiences and intelligent systems.'
  );

  return (
    <>
      <Hero />
      <AboutSection />
      <VisionMissionSection />
      <SolutionsSection />
      <ClientsSection />
      <ClosingCTA />
    </>
  );
}
