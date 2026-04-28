import { useEffect, useRef, useState } from 'react';
import { useData } from '../lib/DataContext';
import { SectionHeader } from './About';

export default function Projects() {
  const { data } = useData();
  const { projects } = data;
  const [filter, setFilter] = useState('all');
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const filtered = filter === 'all' ? projects : projects.filter(p => p.type === filter);

  return (
    <section id="projects" className="py-28 relative"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(124,58,237,0.03), transparent)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader label="04 — Projects" title="What I've Built" center />

        {/* Filter */}
        <div className="flex flex-wrap gap-3 justify-center mt-10 mb-12">
          {['all', 'security', 'data'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-xs px-5 py-2 rounded-full border transition-all duration-300 ${
                filter === f
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-black font-600'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[rgba(0,212,255,0.4)] hover:text-white'
              }`}
            >
              {f === 'all' ? 'All Projects' : f === 'security' ? '🛡️ Security' : '📊 Data'}
            </button>
          ))}
        </div>

        <div ref={ref} className="fade-section grid md:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const typeConfig = {
    security: { icon: '🛡️', label: 'Security', color: '#7C3AED' },
    data: { icon: '📊', label: 'Data', color: '#00D4FF' },
  };
  const config = typeConfig[project.type] || typeConfig.data;

  return (
    <div className="project-card group" style={{ animationDelay: `${index * 0.1}s` }}>
      {/* Card header */}
      <div className="p-6 pb-0">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
              style={{ background: `${config.color}15`, border: `1px solid ${config.color}30` }}>
              {config.icon}
            </div>
            <span className="tag-pill" style={{ borderColor: `${config.color}40`, color: config.color }}>
              {config.label}
            </span>
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[var(--panel)] border border-[var(--border)] flex items-center justify-center
                  hover:border-[var(--accent)] hover:text-[var(--accent)] text-[var(--text-muted)] transition-all duration-200">
                <GitHubIcon />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[var(--panel)] border border-[var(--border)] flex items-center justify-center
                  hover:border-[var(--accent)] hover:text-[var(--accent)] text-[var(--text-muted)] transition-all duration-200">
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>

        <h3 className="font-display font-700 text-white text-xl mb-3 group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-5">{project.description}</p>
      </div>

      {/* Tags */}
      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
          {project.tags.map(tag => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  );
}
