'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FeaturedSection from '@/components/FeaturedSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import AchievementsSection from '@/components/AchievementsSection';
import ContactSection from '@/components/ContactSection';

const SakuraBackground = dynamic(() => import('@/components/SakuraBackground'), { ssr: false });
const TerminalModal = dynamic(() => import('@/components/TerminalModal'), { ssr: false });

export default function Home() {
  return (
    <>
      <SakuraBackground />
      <Navbar />
      <TerminalModal />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <FeaturedSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </>
  );
}
