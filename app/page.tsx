import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import EducationAddress from "@/components/sections/EducationAddress";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      <Hero />
      <About />
      <EducationAddress />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
