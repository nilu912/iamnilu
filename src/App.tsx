import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Home from './components/Home';
import Architecture from './components/Architecture';
import Work from './components/Work';
import Experience from './components/Experience';
import Skills from './components/Skills';
import EducationCerts from './components/EducationCerts';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ProjectItem } from './data/portfolioData';

const SECTION_IDS = [
  'home',
  'architecture',
  'work',
  'experience',
  'skills',
  'education',
  'contact',
];

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('nilu-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('nilu-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleRatios: Record<string, number> = {};

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios[id] = entry.isIntersecting ? entry.intersectionRatio : 0;
          });
          const best = Object.entries(visibleRatios).sort((a, b) => b[1] - a[1])[0];
          if (best && best[1] > 0) {
            setActiveSection(best[0]);
          }
        },
        { threshold: [0.15, 0.35, 0.6], rootMargin: '-80px 0px -30% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-secondary)] overflow-x-hidden">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        activeSection={activeSection}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <main>
        <Home />
        <Architecture />
        <Work selectedProject={selectedProject} onSelectProject={setSelectedProject} />
        <Experience />
        <Skills />
        <EducationCerts />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
