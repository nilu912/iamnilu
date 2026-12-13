import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  ServerCog,
  Cloud,
  Database,
  Blocks,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Layout size={18} />,
  backend: <ServerCog size={18} />,
  cloud: <Cloud size={18} />,
  'databases-ai': <Database size={18} />,
  blockchain: <Blocks size={18} />,
};

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories = portfolioData.skillCategories.filter((cat) =>
    selectedCategory === 'all' ? true : cat.id === selectedCategory
  );

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">04.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Technical Skills Matrix
          </h2>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 sm:mb-10">
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
            Full-stack engineering, multi-node cloud networking, AI/RAG retrieval pipelines, and
            EVM smart contract tooling.
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                  : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              All Categories
            </button>
            {portfolioData.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat.title.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true, amount: 'some' }}
              className={`surface-card p-4 sm:p-6 min-w-0 space-y-4 ${
                visibleCategories.length === 5 && idx === 2 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                    {CATEGORY_ICONS[category.id]}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{category.subtitle}</p>
                  </div>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                  {category.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--accent)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
