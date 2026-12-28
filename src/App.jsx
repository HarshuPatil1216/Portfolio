import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import { useResumeStatus } from './hooks/useResumeStatus';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const resumeStatus = useResumeStatus(portfolioData.resume.path);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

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
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Ensure scrolling to very top highlights Home and very bottom highlights Contact
    const handleEdgeScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollY < 120) {
        setActiveSection('home');
      } else if (scrollY + window.innerHeight >= docHeight - 60) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Ambient dark + purple layered background */}
        <div className="ambient-bg" aria-hidden="true">
          <div className="ambient-bg__orb ambient-bg__orb--top" />
          <div className="ambient-bg__orb ambient-bg__orb--mid" />
          <div className="ambient-bg__orb ambient-bg__orb--bottom" />
          <div className="ambient-bg__grid" />
        </div>

        <Navbar
          activeSection={activeSection}
          resumeStatus={resumeStatus}
          onResumeMissingClick={() => setResumeModalOpen(true)}
        />

        <main id="main-content">
          <Hero
            resumeStatus={resumeStatus}
            onResumeMissingClick={() => setResumeModalOpen(true)}
          />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Education />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
