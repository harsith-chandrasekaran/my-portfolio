import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#e9e9e9]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ProjectsSection />
      <ExperienceSection />
      <Contact />
    </main>
  );
}
