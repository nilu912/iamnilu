import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Network,
  FileDown,
  MapPin,
  Copy,
  Check,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import niluPortrait from '../assets/nilu-portrait.webp';
import { portfolioData } from '../data/portfolioData';

const Home: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.profile.email}`;
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 w-[40rem] h-[22rem] rounded-full bg-[var(--accent)]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[26rem] h-[18rem] rounded-full bg-[var(--emerald)]/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6">
            {/* Live Infrastructure Badge */}
            <div className="inline-flex max-w-full items-center gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] sm:text-xs font-mono text-[var(--text-primary)] leading-snug">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--emerald)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--emerald)]" />
              </span>
              <span className="break-words">{portfolioData.profile.liveBadge}</span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-sm sm:text-base font-semibold text-[var(--accent)]">
                  {portfolioData.profile.name}
                </span>
                <span className="text-[var(--border-subtle)] hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                  <MapPin size={13} className="text-[var(--emerald)] shrink-0" />
                  {portfolioData.profile.location}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)]">
                {portfolioData.profile.headline}
              </h1>
              <p className="text-base sm:text-xl font-medium text-[var(--accent)] leading-snug max-w-2xl">
                {portfolioData.profile.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {portfolioData.profile.summary}
            </p>

            {/* Primary & Action CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="btn-primary w-full sm:w-auto cursor-pointer"
              >
                Explore Projects
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('architecture')}
                className="btn-secondary w-full sm:w-auto cursor-pointer"
              >
                <Network size={15} className="text-[var(--emerald)]" />
                Infrastructure Map
              </button>

              <a
                href={portfolioData.profile.resumeUrl}
                download={portfolioData.profile.resumeFileName}
                className="btn-secondary w-full sm:w-auto"
              >
                <FileDown size={15} className="text-[var(--accent)]" />
                Download Resume
              </a>
            </div>

            {/* Social quick links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <GitHubIcon size={14} />
                GitHub
              </a>
              <a
                href={portfolioData.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <LinkedInIcon size={14} />
                LinkedIn
              </a>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                Host:{' '}
                <span className="text-[var(--text-primary)]">
                  {portfolioData.site.primaryDomain}
                </span>
              </span>
            </div>
          </div>

          {/* Right column: Portrait & Live Host Telemetry Card */}
          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="surface-card overflow-hidden">
              {/* Top terminal bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70">
                <div className="flex items-center gap-2 min-w-0">
                  <Server size={13} className="text-[var(--accent)] shrink-0" />
                  <span className="font-mono text-xs text-[var(--text-primary)] truncate">
                    node://oracle-a1-arm64
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--emerald-soft)] text-[var(--emerald)] shrink-0">
                  <ShieldCheck size={11} />
                  SSL + Mesh OK
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-4 sm:space-y-5">
                {/* Profile header inside card */}
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shrink-0">
                    <img
                      src={niluPortrait}
                      alt="Nilu Panchal"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                      {portfolioData.profile.name}
                    </h2>
                    <p className="text-xs font-mono text-[var(--accent)] leading-snug">
                      React JS Developer @ Emerging Five
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-mono leading-snug">
                      M.Sc. Blockchain (8.89 CGPA) • MIT-WPU
                    </p>
                  </div>
                </div>

                {/* Live Subdomain Routing Preview */}
                <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[var(--text-muted)]">
                    <span>Active Subdomain Routes</span>
                    <span className="text-[var(--emerald)] shrink-0">4 services</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                    <span className="px-2 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-primary)] truncate">
                      lexusnc.me
                    </span>
                    <span className="px-2 py-1 rounded bg-[var(--bg-surface)] text-[var(--emerald)] truncate">
                      rag.lexusnc.me
                    </span>
                    <span className="px-2 py-1 rounded bg-[var(--bg-surface)] text-[var(--accent)] truncate">
                      web3.lexusnc.me
                    </span>
                    <span className="px-2 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)] truncate">
                      local.lexusnc.me
                    </span>
                  </div>
                </div>

                {/* Copy Email Quick Action */}
                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--text-secondary)] truncate">
                    {portfolioData.profile.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[11px] text-[var(--text-primary)] shrink-0 cursor-pointer transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-[var(--emerald)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Metric Strip */}
        <motion.div
          initial={{ opacity: 0.95, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 mt-10 sm:mt-14"
        >
          {portfolioData.metrics.map((metric) => (
            <div key={metric.label} className="surface-card px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </span>
              <span className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] mt-1">
                {metric.value}
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[var(--accent)] mt-0.5 leading-snug">
                {metric.detail}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
