import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { StorySection } from '@/components/sections/StorySection';
import { JourneySection } from '@/components/sections/JourneySection';
import { LeadershipSection } from '@/components/sections/LeadershipSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { EngagementSection } from '@/components/sections/EngagementSection';
import { ReflectionSection } from '@/components/sections/ReflectionSection';
import { ConnectSection } from '@/components/sections/ConnectSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      <Navbar />
      <HeroSection />
      <StorySection />
      <JourneySection />
      <LeadershipSection />
      <SkillsSection />
      <EngagementSection />
      <ReflectionSection />
      <ConnectSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
