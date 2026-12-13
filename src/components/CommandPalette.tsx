import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Sun,
  Moon,
  FileText,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  meta?: string;
  isCopy?: boolean;
  isTheme?: boolean;
  isResume?: boolean;
  external?: boolean;
  run: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const actions = useMemo<PaletteAction[]>(() => {
    const sections = [
      { id: 'nav-home', group: 'Navigate', label: 'Go to Home / Overview', target: 'home' },
      {
        id: 'nav-arch',
        group: 'Navigate',
        label: 'Go to Hybrid Cloud Architecture',
        target: 'architecture',
      },
      { id: 'nav-work', group: 'Navigate', label: 'Go to Featured Projects', target: 'work' },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Go to Work Experience',
        target: 'experience',
      },
      { id: 'nav-skills', group: 'Navigate', label: 'Go to Technical Skills', target: 'skills' },
      {
        id: 'nav-edu',
        group: 'Navigate',
        label: 'Go to Education, DSA & Certifications',
        target: 'education',
      },
      { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', target: 'contact' },
    ].map((item) => ({
      id: item.id,
      group: item.group,
      label: item.label,
      run: () => {
        onClose();
        document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projects: PaletteAction[] = portfolioData.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `Inspect: ${p.title}`,
      meta: p.category,
      run: () => {
        onClose();
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        onSelectProject(p);
      },
    }));

    const utilities: PaletteAction[] = [
      {
        id: 'copy-email',
        group: 'Actions',
        label: copiedEmail
          ? 'Email copied to clipboard!'
          : `Copy Email (${portfolioData.profile.email})`,
        isCopy: true,
        run: async () => {
          await navigator.clipboard?.writeText(portfolioData.profile.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'open-resume',
        group: 'Links',
        label: 'Open Resume (PDF)',
        external: true,
        run: () => {
          window.open(portfolioData.profile.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        isTheme: true,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Links',
        label: 'Open GitHub Profile (@nilu912)',
        external: true,
        run: () => {
          window.open(portfolioData.profile.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        external: true,
        run: () => {
          window.open(portfolioData.profile.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...sections, ...projects, ...utilities];
  }, [copiedEmail, onClose, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.meta && a.meta.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[8vh] sm:pt-[14vh] px-3 sm:px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="text-[var(--accent)] shrink-0" size={16} />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, node, or action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[65dvh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-[var(--text-muted)] py-8 font-mono">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--accent)] shrink-0">
                          {item.group}
                        </span>
                        <span className="truncate font-medium">{item.label}</span>
                      </div>
                      <span className="text-[var(--text-muted)] shrink-0 ml-2">
                        {item.isCopy ? (
                          copiedEmail ? (
                            <Check className="text-[var(--emerald)]" size={14} />
                          ) : (
                            <Copy size={14} />
                          )
                        ) : item.isResume ? (
                          <FileText size={14} />
                        ) : item.isTheme ? (
                          theme === 'dark' ? (
                            <Sun size={14} />
                          ) : (
                            <Moon size={14} />
                          )
                        ) : item.external ? (
                          <ExternalLink size={13} />
                        ) : (
                          <ArrowRight size={13} />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
