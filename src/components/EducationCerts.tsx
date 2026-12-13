import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const EducationCerts: React.FC = () => {
  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">05.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Education, DSA &amp; Certifications
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left: Education & DSA */}
          <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                viewport={{ once: true, amount: 'some' }}
                className="surface-card p-4 sm:p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap size={18} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap sm:flex-col sm:items-end items-center gap-2 sm:gap-1 pl-[52px] sm:pl-0 shrink-0">
                    <span className="font-mono text-xs text-[var(--accent)]">{edu.period}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--emerald-soft)] text-[var(--emerald)] font-semibold">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed sm:pl-[52px]">
                  {edu.note}
                </p>
              </motion.div>
            ))}

            {/* Problem Solving / DSA Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12 }}
              viewport={{ once: true, amount: 'some' }}
              className="surface-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-[var(--border-strong)]"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald)] flex items-center justify-center shrink-0">
                  <Code2 size={18} />
                </span>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--emerald)]">
                    Problem Solving • {portfolioData.dsa.platform}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mt-0.5">
                    {portfolioData.dsa.stat}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                    {portfolioData.dsa.focus}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] shrink-0 self-start sm:self-center">
                DSA Verified
              </span>
            </motion.div>
          </div>

          {/* Right: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            viewport={{ once: true, amount: 'some' }}
            className="lg:col-span-5 min-w-0 surface-card p-4 sm:p-6 flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                  <Award size={17} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Certifications</h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Verified technical programs &amp; bootcamps
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {portfolioData.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1"
                  >
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                      {cert.title}
                    </h4>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--accent)]">{cert.issuer}</span>
                      <span className="text-[var(--text-muted)]">{cert.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] font-mono text-xs text-[var(--text-muted)]">
              Continuous upskilling across Web3 security, React architecture, and cloud DevOps.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationCerts;
