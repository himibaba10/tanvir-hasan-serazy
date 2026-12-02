import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Skills />
        <MarqueeBand />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
