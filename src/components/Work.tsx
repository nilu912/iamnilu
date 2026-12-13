import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  X,
  Server,
  Layers,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface WorkProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack & Cloud',
  'AI & RAG',
  'Blockchain & Web3',
];

const Work: React.FC<WorkProps> = ({ selectedProject, onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = portfolioData.projects.filter((project) =>
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onSelectProject, selectedProject]);

  return (
    <section id="work" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">02.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 sm:mb-10">
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Production web applications, hybrid cloud infrastructure, RAG AI pipelines, and Web3
            platforms deployed across Oracle Cloud, local workstations, and enterprise environments.
          </p>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? portfolioData.projects.length
                  : portfolioData.projects.filter((p) => p.category === category).length;
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              viewport={{ once: true, amount: 'some' }}
              onClick={() => onSelectProject(project)}
              className="surface-card group p-4 sm:p-6 min-w-0 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--emerald-soft)] text-[var(--emerald)]">
                    <Server size={11} />
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <span>{project.category}</span>
                    <span>•</span>
                    <span className="text-[var(--text-primary)]">{project.year}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-3">
                  {project.title}
                </h3>

                {/* Impact Bullets */}
                <ul className="space-y-2 mb-5">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="text-[var(--accent)] mt-1 text-xs shrink-0">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions Row */}
                <div
                  className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:brightness-105 transition-all"
                      >
                        <ExternalLink size={12} />
                        {project.liveLabel || 'Live Demo'}
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                      >
                        <GitHubIcon size={13} />
                        Source Code
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <Layers size={12} />
                    Architecture
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Architecture & Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl p-4 sm:p-8 space-y-5 sm:space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--emerald-soft)] text-[var(--emerald)]">
                      {selectedProject.badge}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {selectedProject.category} • {selectedProject.year}
                    </span>
                  </div>
                  <h3
                    id="modal-project-title"
                    className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project modal"
                  className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  Deployment &amp; Architecture Note
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  Key Engineering Impact
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="text-[var(--emerald)] mt-1">▹</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs sm:text-sm"
                    >
                      <ExternalLink size={14} />
                      {selectedProject.liveLabel || 'Live Demo'}
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs sm:text-sm"
                    >
                      <GitHubIcon size={14} />
                      Source Code
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Close [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
