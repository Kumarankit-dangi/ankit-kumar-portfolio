import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Experience } from '@/sections/Experience';
import { Contact } from '@/sections/Contact';

export function Home() {
  const [presetProjectType, setPresetProjectType] = useState<string | null>(null);

  const handleSelectService = (projectType: string) => {
    setPresetProjectType(projectType);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact presetProjectType={presetProjectType} />
      </main>
      <Footer />
    </>
  );
}
