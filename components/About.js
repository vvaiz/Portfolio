import { useEffect, useRef } from 'react';
import { useData } from '../lib/DataContext';

export default function About() {
  const { data } = useData();
  const { personal } = data;
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { label: 'Focus Areas', value: '2+', sub: 'Data & Security' },
    { label: 'Tech Tools', value: '20+', sub: 'In My Stack' },
    { label: 'Domains', value: '4', sub: 'Dev, Data, Cloud, Sec' },
    { label: 'Mode', value: '24/7', sub: 'Learning' },
  ];

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <SectionHeader label="01 — About" title="Who I Am" />

        <div ref={ref} className="fade-section grid lg:grid-cols-2 gap-16 items-start mt-16">
          {/* Text */}
          <div>
            <div className="scan-container grad-border p-8 mb-8">
              <div className="scan-line" />
              <div className="font-mono text-xs text-[var(--accent)] mb-4 flex items-center gap-2">
                <span>root@advaith:~$</span>
                <span className="text-[var(--text-muted)]">whoami</span>
              </div>
              {personal.about.split('\n\n').map((para, i) => (
                <p key={i} className="text-[var(--text-muted)] leading-relaxed mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Location', value: personal.location, icon: '📍' },
                { label: 'Email', value: personal.email, icon: '✉️' },
                { label: 'Focus', value: 'Data & Cybersecurity', icon: '🎯' },
                { label: 'Status', value: 'Open to Opportunities', icon: '✅' },
              ].map(item => (
                <div key={item.label} className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4">
                  <div className="text-lg mb-1">{item.icon}</div>
                  <div className="font-mono text-xs text-[var(--accent)] mb-1">{item.label}</div>
                  <div className="text-sm text-white font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat) => (
                <div key={stat.label}
                  className="relative bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center overflow-hidden group hover:border-[rgba(0,212,255,0.4)] transition-all duration-300">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'radial-gradient(circle at center, rgba(0,212,255,0.04) 0%, transparent 70%)' }} />
                  <div className="font-display text-4xl font-800 text-[var(--accent)] glow-text mb-1">{stat.value}</div>
                  <div className="font-display text-sm font-600 text-white mb-1">{stat.label}</div>
                  <div className="font-mono text-xs text-[var(--text-muted)]">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Dual focus cards */}
            <div className="space-y-4">
              {[
                {
                  icon: '📊',
                  title: 'Data Analytics',
                  desc: 'Building dashboards, predictive models, and data pipelines that transform raw numbers into strategic decisions.',
                  color: 'var(--accent)',
                },
                {
                  icon: '🛡️',
                  title: 'Cybersecurity',
                  desc: 'Identifying vulnerabilities through penetration testing, securing networks, and analyzing threats before they materialize.',
                  color: 'var(--accent2)',
                },
              ].map(item => (
                <div key={item.title}
                  className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 flex gap-4 hover:border-[rgba(0,212,255,0.3)] transition-all">
                  <div className="text-3xl shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-display font-700 text-white mb-1" style={{ color: item.color }}>{item.title}</h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ label, title, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <div className="font-mono text-xs text-[var(--accent)] mb-3 tracking-widest uppercase">{label}</div>
      <h2 className="font-display text-4xl md:text-5xl font-800 text-white leading-tight">
        {title}
        <span className="text-[var(--accent)]">.</span>
      </h2>
    </div>
  );
}
