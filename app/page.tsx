import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { BentoAbout } from "@/components/BentoAbout";
import { TechAndCTA } from "@/components/TechAndCTA";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SpotlightMarquee } from "@/components/SpotlightMarquee";
import { EducationCard } from "@/components/EducationCard";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="min-w-0">
        <HeroSection />
        <BentoAbout />
        <TechAndCTA />
        <ProjectsShowcase />
        <ExperienceSection />
        <SpotlightMarquee />
        <EducationCard />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
