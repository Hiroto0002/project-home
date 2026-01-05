import Navigation from '../components/layout/Navigation';
import Hero from '../components/sections/Hero';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      {/* この下に他のセクションを続けていく */}
    </main>
  );
}