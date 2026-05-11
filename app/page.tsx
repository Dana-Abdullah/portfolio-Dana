import { AboutSection } from "@/components/portfolio/AboutSection";
import { EducationSkillsSection } from "@/components/portfolio/EducationSkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { Footer } from "@/components/portfolio/Footer";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { Navbar } from "@/components/portfolio/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-page text-zinc-900">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 sm:px-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSkillsSection />
      </main>
      <Footer />
    </div>
  );
}
