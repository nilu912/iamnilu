import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">03.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Work Experience
          </h2>
        </div>

        <div className="relative pl-5 sm:pl-8 space-y-5 sm:space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[var(--border-subtle)]">
          {portfolioData.experience.map((job, idx) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              viewport={{ once: true, amount: 'some' }}
              className="relative surface-card p-4 sm:p-7 min-w-0"
            >
              <span className="absolute -left-[21px] sm:-left-[31px] top-5 sm:top-6 w-5 h-5 rounded-full flex items-center justify-center border-2 border-[var(--bg-primary)] bg-[var(--accent)] text-[var(--accent-contrast)]">
                <Briefcase size={10} />
              </span>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {job.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--emerald-soft)] text-[var(--emerald)]">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[var(--accent)] mt-1">
                    {job.company}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] shrink-0">
                  <Calendar size={13} className="text-[var(--accent)]" />
                  {job.period}
                </span>
              </div>

              <ul className="space-y-2.5">
                {job.highlights.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="text-[var(--accent)] mt-1 text-xs shrink-0">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
