import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <p className="font-mono text-xs sm:text-sm text-[var(--text-primary)]">
            © 2026 {portfolioData.profile.name} • Deployed on Oracle Cloud Infrastructure via
            Docker &amp; NGINX
          </p>
          <p className="text-xs text-[var(--text-muted)] font-mono">
            {portfolioData.site.primaryUrl} • React 18, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={portfolioData.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={portfolioData.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            href={`mailto:${portfolioData.profile.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <Mail size={16} />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="ml-1 px-3 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ArrowUp size={13} />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
