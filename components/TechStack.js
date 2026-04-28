import { useEffect, useRef } from 'react';
import { useData } from '../lib/DataContext';
import { SectionHeader } from './About';

const TECH_ICONS = {
  // Frontend
  'React': '⚛️', 'HTML': '🌐', 'CSS': '🎨', 'JavaScript': '🟡',
  'Vue': '💚', 'Next.js': '▲',
  // Backend
  'Python': '🐍', 'Java': '☕', 'Node.js': '🟢', 'OAuth': '🔑',
  'AWS': '☁️', 'Google Cloud': '🔵', 'Postman': '📮', 'OpenAPI': '📋', 'Figma': '🎭',
  // Databases
  'MongoDB': '🍃', 'SQL': '🗄️', 'Tableau': '📊', 'Vercel': '▲',
  'GitHub': '🐙', 'Linux': '🐧', 'Bash': '💻',
  // Security
  'PowerShell': '🔷', 'Windows CLI': '🪟', 'UNIX': '🖥️', 'Oracle': '🔶',
};

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend', icon: '🖥️', color: '#00D4FF' },
  { key: 'backend', label: 'Backend & Cloud', icon: '⚙️', color: '#10B981' },
  { key: 'databases', label: 'Databases & DevOps', icon: '🗄️', color: '#F59E0B' },
  { key: 'cybersecurity', label: 'Cybersecurity', icon: '🛡️', color: '#7C3AED' },
];

export default function TechStack() {
  const { data } = useData();
  const { techstack } = data;
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="techstack" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader label="03 — Tech Stack" title="My Arsenal" center />

        <div ref={ref} className="fade-section grid md:grid-cols-2 gap-8 mt-16">
          {CATEGORIES.map(cat => {
            const techs = techstack[cat.key] || [];
            return (
              <div key={cat.key}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 hover:border-[rgba(0,212,255,0.25)] transition-all duration-300 group">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                    style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-700 text-white">{cat.label}</h3>
                    <p className="font-mono text-xs" style={{ color: cat.color }}>{techs.length} technologies</p>
                  </div>
                </div>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-2">
                  {techs.map(tech => (
                    <div key={tech}
                      className="flex items-center gap-2 bg-[var(--panel)] border border-[var(--border)] rounded-lg px-3 py-2
                        hover:border-[rgba(0,212,255,0.3)] hover:bg-[rgba(0,212,255,0.04)] transition-all duration-200 cursor-default">
                      <span className="text-sm">{TECH_ICONS[tech] || '⚡'}</span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* All technologies rolling banner */}
        <div className="mt-16 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, var(--bg), transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(-90deg, var(--bg), transparent)' }} />
          <div className="flex gap-4" style={{ animation: 'scroll-left 30s linear infinite', width: 'max-content' }}>
            {[...Object.values(techstack).flat(), ...Object.values(techstack).flat()].map((tech, i) => (
              <div key={i} className="flex items-center gap-2 bg-[var(--surface)] border border-[var(--border)] rounded-full px-4 py-2 whitespace-nowrap shrink-0">
                <span className="text-sm">{TECH_ICONS[tech] || '⚡'}</span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{tech}</span>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes scroll-left {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}
