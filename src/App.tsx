import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import './styles/app.css';

function RevealSection({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="app__main">
        <HeroSection />

        <RevealSection>
          <AboutSection />
        </RevealSection>

        <RevealSection>
          <MenuSection />
        </RevealSection>

        {/* <RevealSection>
          <AdvantagesSection />
        </RevealSection> */}

        {/* <RevealSection>
          <GallerySection />
        </RevealSection> */}

        {/* <RevealSection>
          <TestimonialsSection />
        </RevealSection> */}

        <RevealSection>
          <LocationContactSection />
        </RevealSection>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
