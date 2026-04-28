import { useData } from '../lib/DataContext';

export default function Footer() {
  const { data } = useData();
  const { personal } = data;

  return (
    <footer className="border-t border-[var(--border)] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display font-800 text-lg">
          <span className="text-white">AM</span>
          <span className="text-[var(--accent)]">.</span>
        </div>
        <p className="font-mono text-xs text-[var(--text-muted)] text-center">
          Built with Next.js · Deployed on Vercel · © {new Date().getFullYear()} {personal.name}
        </p>
        <div className="flex gap-4">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">LinkedIn</a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
