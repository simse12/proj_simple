import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import TechStack from '@/components/sections/tech-stack';
import Experience from '@/components/sections/experience';
import Portfolio from '@/components/sections/portfolio';
import Certifications from '@/components/sections/certifications';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TechStack />
        <Experience />
        <Portfolio />
        <Certifications />
      </main>
      <Footer />
    </>
  );
}
