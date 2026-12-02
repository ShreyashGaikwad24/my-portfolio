import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/features/about/AboutSection";
import { CertificatesSection } from "@/features/certifications/CertificatesSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { HeroSection } from "@/features/hero/HeroSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { SkillsSection } from "@/features/skills/SkillsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </div>
  );
}
