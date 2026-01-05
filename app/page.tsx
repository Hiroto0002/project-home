import Hero from '../components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Navigation from '../components/layout/Navigation';
import Footer from '@/components/layout/Footer';

import { Button } from '@/components/ui/button';


export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      {/* この下に他のセクションを続けていく */}
    </main>
  );
}