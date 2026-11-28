import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Projects from "@/components/Projects";
import CraftAndContact from "@/components/CraftAndContact";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0c] text-[#f5f5f7]">
      <Navbar />
      <ScrollyCanvas />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <Projects />
      <CraftAndContact />
    </main>
  );
}
