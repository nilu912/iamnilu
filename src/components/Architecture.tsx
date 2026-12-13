import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Shield,
  Lock,
  Cpu,
  Server,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData, InfraNode } from '../data/portfolioData';

const NODE_ICONS: Record<string, React.ReactNode> = {
  'public-entry': <Shield size={18} />,
  'private-network': <Lock size={18} />,
  'app-host': <Server size={18} />,
  'local-dev': <Cpu size={18} />,
};

const Architecture: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(portfolioData.architecture.nodes[0].id);

  const activeNode: InfraNode =
    portfolioData.architecture.nodes.find((n) => n.id === selectedId) ||
    portfolioData.architecture.nodes[0];

  const subdomainLinks = [
    { label: 'lexusnc.me', url: portfolioData.site.primaryUrl, node: '24/7 App Host' },
    { label: 'rag.lexusnc.me', url: portfolioData.site.subdomains.rag, node: '24/7 App Host' },
    { label: 'web3.lexusnc.me', url: portfolioData.site.subdomains.web3, node: '24/7 App Host' },
    { label: 'local.lexusnc.me', url: portfolioData.site.subdomains.local, node: 'Local Dev' },
  ];

  return (
    <section id="architecture" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">01.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            {portfolioData.architecture.title}
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl mb-8 sm:mb-10 leading-relaxed">
          {portfolioData.architecture.subtitle}
        </p>

        {/* Visual Flow Topology */}
        <div className="surface-card p-4 sm:p-7 mb-6">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[11px] sm:text-xs text-[var(--text-primary)]">
              <Globe size={14} className="text-[var(--accent)] shrink-0" />
              <span>Namecheap DNS (*.lexusnc.me)</span>
              <ArrowRight size={12} className="text-[var(--text-muted)] shrink-0" />
              <span className="text-[var(--emerald)]">NGINX + Certbot HTTPS</span>
              <ArrowRight size={12} className="text-[var(--text-muted)] shrink-0" />
              <span className="text-[var(--accent)]">Tailscale Private Tunnel</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Tap any node to inspect configuration
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {portfolioData.architecture.nodes.map((node, index) => {
              const isSelected = node.id === activeNode.id;
              const isEmerald = node.statusTone === 'emerald';

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 'some' }}
                  onClick={() => setSelectedId(node.id)}
                  className={`min-w-0 text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[var(--bg-elevated)] border-[var(--accent)] shadow-lg shadow-[var(--accent)]/10'
                      : 'bg-[var(--bg-primary)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          isEmerald
                            ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                            : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        }`}
                      >
                        {NODE_ICONS[node.id]}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono ${
                          isEmerald
                            ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                            : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isEmerald ? 'bg-[var(--emerald)]' : 'bg-[var(--accent)]'
                          }`}
                        />
                        {node.status}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {node.nodeLabel}
                    </p>
                    <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                      {node.title}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent)] mt-1">{node.spec}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                    <span className="truncate">{node.domain}</span>
                    <span className="text-[var(--accent)] ml-2">→</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Node Inspector + Subdomain Bar */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
          <div className="lg:col-span-7 min-w-0 surface-card p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="font-mono text-[11px] sm:text-xs text-[var(--accent)] uppercase tracking-wider">
                  {activeNode.nodeLabel} • {activeNode.role}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5">
                  {activeNode.title} ({activeNode.spec})
                </h3>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] max-w-full truncate">
                {activeNode.domain}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {activeNode.description}
            </p>

            <ul className="space-y-2 pt-1">
              {activeNode.details.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 size={15} className="text-[var(--emerald)] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Subdomain Routing Table */}
          <div className="lg:col-span-5 min-w-0 surface-card p-4 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Subdomain Reverse-Proxy Map
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Centralized in <code className="font-mono text-[var(--accent)]">portfolioData.ts</code>
              </p>
            </div>

            <div className="space-y-2">
              {subdomainLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] shrink-0" />
                    <span className="font-mono text-xs text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {item.node}
                    </span>
                    <ExternalLink
                      size={12}
                      className="text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
