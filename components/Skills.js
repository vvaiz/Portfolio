import { useEffect, useRef, useState } from 'react';
import { useData } from '../lib/DataContext';
import { SectionHeader } from './About';

const CATEGORY_LABELS = {
  dev: { label: 'Development', icon: '💻', color: '#00D4FF' },
  data: { label: 'Data', icon: '📊', color: '#10B981' },
  security: { label: 'Security', icon: '🛡️', color: '#7C3AED' },
};

export default function Skills() {
  const { data } = useData();
  const { skills } = data;
  const [activeCategory, setActiveCategory] = useState('all');
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('visible');
          setAnimated(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const categories = ['all', ...Object.keys(CATEGORY_LABELS)];
  const filtered = activeCategory === 'all' ? skills : skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-28 relative" style={{ background: 'linear-gradient(180deg, transparent, rgba(0,212,255,0.02), transparent)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader label="02 — Skills" title="What I Do" center />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mt-10 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs px-5 py-2 rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-black font-600'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[rgba(0,212,255,0.4)] hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Skills' : CATEGORY_LABELS[cat]?.label}
            </button>
          ))}
        </div>

        <div ref={ref} className="fade-section space-y-4 max-w-3xl mx-auto">
          {filtered.map((skill, i) => {
            const cat = CATEGORY_LABELS[skill.category];
            return (
              <div key={skill.id} className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5
                hover:border-[rgba(0,212,255,0.3)] transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{cat?.icon}</span>
                    <span className="font-display font-600 text-white">{skill.name}</span>
                    <span className="tag-pill">{cat?.label}</span>
                  </div>
                  <span className="font-mono text-sm" style={{ color: cat?.color || 'var(--accent)' }}>
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: animated ? `${skill.level}%` : '0%',
                      background: `linear-gradient(90deg, ${cat?.color || 'var(--accent)'}, rgba(124,58,237,0.8))`,
                      transitionDelay: `${i * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
