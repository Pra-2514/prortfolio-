import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import KatanaIntro from './components/KatanaIntro';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import KatanaDivider from './components/KatanaDivider';
import { NAV_ITEMS } from './data/portfolioData';
import { katanaAudio } from './utils/katanaAudio';

export default function App() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [showIntro, setShowIntro] = useState(() => !prefersReducedMotion);
  const [isReplay, setIsReplay] = useState(false);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleToggleMute = useCallback(async () => {
    setIsMuted((prev) => {
      const next = !prev;
      katanaAudio.setMuted(next);
      if (!next) {
        katanaAudio.ensureRunning();
      }
      return next;
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIsReplay(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsReplay(true);
    setIntroRunKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    if (showIntro) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060608] text-zinc-100">
        <AnimatePresence mode="wait">
          {showIntro && (
            <KatanaIntro
              key={introRunKey}
              onComplete={handleIntroComplete}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
              reducedMotion={prefersReducedMotion}
              isReplay={isReplay}
            />
          )}
        </AnimatePresence>

        <AmbientBackground reducedMotion={prefersReducedMotion} />

        <Navbar
          activeSection={activeSection}
          onReplayIntro={handleReplayIntro}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />

        <main>
          <Hero reducedMotion={prefersReducedMotion} />

          <KatanaDivider index="01" label="Profile" />
          <About />

          <KatanaDivider index="02" label="Stack" />
          <Skills />

          <KatanaDivider index="03" label="Build" />
          <Projects />

          <KatanaDivider index="04" label="Recognition" />
          <Achievements />

          <KatanaDivider index="05" label="Academics" />
          <Education />

          <KatanaDivider index="06" label="Connect" />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
