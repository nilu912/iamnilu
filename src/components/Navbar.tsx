import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Mail,
  Sun,
  Moon,
  Terminal,
  FileText,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'architecture', num: '01', label: 'Architecture' },
  { id: 'work', num: '02', label: 'Projects' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'education', num: '05', label: 'Education' },
  { id: 'contact', num: '06', label: 'Contact' },
];

const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenPalette,
  activeSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-primary)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-lg shadow-black/15'
          : 'bg-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="h-[2px] w-full bg-gradient-to-r from-[var(--emerald)] via-[var(--accent)] to-[var(--emerald)]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none shrink-0"
        >
          <span className="w-9 h-9 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] flex items-center justify-center font-display font-bold text-base text-[var(--text-primary)] transition-colors">
            N<span className="text-[var(--emerald)]">.</span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
              {portfolioData.profile.brandTag}
            </span>
            <span className="font-mono text-[10px] text-[var(--emerald)] mt-0.5 hidden sm:inline">
              ARM64 • NGINX
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                <span className="font-mono text-[11px] text-[var(--accent)] mr-1 opacity-80">
                  {item.num}.
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            title="Quick Jump (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Terminal className="text-[var(--accent)]" size={13} />
            <span className="hidden md:inline">Quick Jump</span>
            <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--bg-elevated)] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={portfolioData.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium border border-[var(--border-strong)] text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
          >
            <FileText size={13} />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-[66px] h-[calc(100dvh-66px)] bg-[var(--bg-primary)]/95 backdrop-blur-xl border-t border-[var(--border-subtle)] p-4 sm:p-6 flex flex-col justify-between z-40 overflow-y-auto"
          >
            <div className="space-y-2 mt-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-left text-base font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <span>
                    <span className="font-mono text-xs text-[var(--accent)] mr-3">
                      {item.num}.
                    </span>
                    {item.label}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">→</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-left text-sm font-mono text-[var(--text-secondary)] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Terminal className="text-[var(--accent)]" size={14} />
                  Open Command Palette
                </span>
                <kbd className="text-xs text-[var(--text-muted)]">⌘K</kbd>
              </button>
            </div>

            <div className="space-y-4 pt-6 pb-4">
              <a
                href={portfolioData.profile.resumeUrl}
                download={portfolioData.profile.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <FileText size={15} />
                Download Resume
              </a>

              <div className="flex items-center justify-center gap-4">
                <a
                  href={portfolioData.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon size={18} />
                </a>
                <a
                  href={portfolioData.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <LinkedInIcon size={18} />
                </a>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  aria-label="Email"
                  className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
