import { useEffect, useRef } from 'react';
import { useData } from '../lib/DataContext';
import { SectionHeader } from './About';

export default function Certifications() {
  const { data } = useData();
  const { certifications } = data;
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
    <section id="certifications" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader label="05 — Certifications" title="Credentials" center />

        <div ref={ref} className="fade-section grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {certifications.map((cert, i) => (
            <div key={cert.id} className="cert-card group" style={{ animationDelay: `${i * 0.1}s` }}>
              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"
                style={{ background: 'radial-gradient(circle at top left, rgba(0,212,255,0.06) 0%, transparent 60%)' }} />

              <div className="text-4xl mb-4">{cert.badge}</div>
              <h3 className="font-display font-700 text-white text-base leading-tight mb-2">{cert.name}</h3>
              <p className="font-mono text-xs text-[var(--accent)] mb-1">{cert.issuer}</p>
              <p className="font-mono text-xs text-[var(--text-muted)] mb-4">{cert.date}</p>

              {cert.link && cert.link !== '#' && (
                <a href={cert.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
                  View Certificate
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                </a>
              )}

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 opacity-20 group-hover:opacity-40 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, transparent 50%, rgba(0,212,255,0.3) 50%)',
                  borderRadius: '0 12px 0 0',
                }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
