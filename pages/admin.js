import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useData } from '../lib/DataContext';

const ADMIN_PASSWORD = 'advaith2024'; // Change this!

export default function Admin() {
  const { data, updateData, resetData } = useData();
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [activeTab, setActiveTab] = useState('personal');
  const [localData, setLocalData] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const ok = sessionStorage.getItem('admin_auth');
    if (ok === '1') setAuthed(true);
  }, []);

  useEffect(() => {
    if (data) setLocalData(JSON.parse(JSON.stringify(data)));
  }, [data]);

  const login = () => {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem('admin_auth', '1');
      setPwError('');
    } else {
      setPwError('Incorrect password.');
    }
  };

  const logout = () => {
    setAuthed(false);
    sessionStorage.removeItem('admin_auth');
  };

  const handleSave = () => {
    updateData(localData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm('Reset all data to defaults? This cannot be undone.')) {
      resetData();
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Head><title>Admin — Advaith Portfolio</title></Head>
        <div className="w-full max-w-sm">
          <div className="scan-container grad-border p-8">
            <div className="scan-line" />
            <div className="font-mono text-xs text-[var(--accent)] mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse inline-block" />
              admin@advaith:~$
            </div>
            <h1 className="font-display text-2xl font-800 text-white mb-2">Admin Panel</h1>
            <p className="text-[var(--text-muted)] text-sm mb-8">Enter your password to continue.</p>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && login()}
              placeholder="Password"
              className="w-full bg-[var(--panel)] border border-[var(--border)] rounded-lg px-4 py-3 text-white font-mono text-sm mb-3 outline-none focus:border-[var(--accent)] transition-colors"
            />
            {pwError && <p className="text-red-400 font-mono text-xs mb-3">{pwError}</p>}
            <button onClick={login} className="btn-primary w-full">Login</button>
            <div className="mt-6 text-center">
              <Link href="/" className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
                ← Back to Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!localData) return null;

  const tabs = [
    { id: 'personal', label: 'Personal', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'techstack', label: 'Tech Stack', icon: '🔧' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certifications', label: 'Certifications', icon: '🏆' },
  ];

  return (
    <div className="min-h-screen">
      <Head><title>Admin — Advaith Portfolio</title></Head>

      {/* Admin Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[rgba(5,10,14,0.98)] backdrop-blur-xl border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display font-800 text-lg">
              AM<span className="text-[var(--accent)]">.</span>
            </span>
            <span className="font-mono text-xs text-[var(--accent)] border border-[rgba(0,212,255,0.3)] px-3 py-1 rounded-full">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleReset}
              className="font-mono text-xs text-red-400 border border-red-900 px-3 py-1.5 rounded-lg hover:bg-red-900/20 transition-colors">
              Reset Defaults
            </button>
            <button onClick={handleSave} className="btn-primary py-2 px-6 relative">
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
            <Link href="/" className="btn-outline py-2 px-4 text-xs">View Site</Link>
            <button onClick={logout} className="text-[var(--text-muted)] hover:text-white font-mono text-xs ml-2 transition-colors">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 flex gap-8">
        {/* Sidebar tabs */}
        <aside className="w-52 shrink-0">
          <div className="sticky top-28 space-y-1">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg font-display font-600 text-sm transition-all ${
                  activeTab === tab.id
                    ? 'bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface)]'
                }`}>
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          {activeTab === 'personal' && <PersonalEditor data={localData} setData={setLocalData} />}
          {activeTab === 'skills' && <SkillsEditor data={localData} setData={setLocalData} />}
          {activeTab === 'techstack' && <TechStackEditor data={localData} setData={setLocalData} />}
          {activeTab === 'projects' && <ProjectsEditor data={localData} setData={setLocalData} />}
          {activeTab === 'certifications' && <CertsEditor data={localData} setData={setLocalData} />}
        </main>
      </div>
    </div>
  );
}

// ── Personal Editor ──────────────────────────────────────────────────────────
function PersonalEditor({ data, setData }) {
  const p = data.personal;
  const set = (key, val) => setData({ ...data, personal: { ...p, [key]: val } });
  return (
    <Section title="Personal Information">
      {[
        { key: 'name', label: 'Full Name' },
        { key: 'title', label: 'Title / Role' },
        { key: 'tagline', label: 'Tagline' },
        { key: 'email', label: 'Email' },
        { key: 'location', label: 'Location' },
        { key: 'linkedin', label: 'LinkedIn URL' },
        { key: 'github', label: 'GitHub URL' },
      ].map(field => (
        <Field key={field.key} label={field.label}>
          <input
            className="admin-input"
            value={p[field.key] || ''}
            onChange={e => set(field.key, e.target.value)}
          />
        </Field>
      ))}
      <Field label="About Me (use blank lines to separate paragraphs)">
        <textarea
          className="admin-input min-h-48 resize-y"
          value={p.about || ''}
          onChange={e => set('about', e.target.value)}
        />
      </Field>
      <style>{`.admin-input { width:100%; background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:10px 14px; color:white; font-family:'DM Sans',sans-serif; font-size:0.9rem; outline:none; transition:border-color 0.2s; } .admin-input:focus { border-color:var(--accent); }`}</style>
    </Section>
  );
}

// ── Skills Editor ──────────────────────────────────────────────────────────
function SkillsEditor({ data, setData }) {
  const skills = data.skills;
  const updateSkill = (id, key, val) => {
    setData({ ...data, skills: skills.map(s => s.id === id ? { ...s, [key]: val } : s) });
  };
  const addSkill = () => {
    const newId = Math.max(...skills.map(s => s.id), 0) + 1;
    setData({ ...data, skills: [...skills, { id: newId, name: 'New Skill', level: 70, category: 'dev' }] });
  };
  const removeSkill = (id) => {
    setData({ ...data, skills: skills.filter(s => s.id !== id) });
  };

  return (
    <Section title="Skills">
      <div className="space-y-4 mb-6">
        {skills.map(skill => (
          <div key={skill.id} className="admin-card">
            <div className="grid grid-cols-3 gap-4 items-center">
              <div>
                <label className="admin-label">Skill Name</label>
                <input className="admin-input" value={skill.name} onChange={e => updateSkill(skill.id, 'name', e.target.value)} />
              </div>
              <div>
                <label className="admin-label">Level (0–100): <span className="text-[var(--accent)]">{skill.level}%</span></label>
                <input type="range" min="0" max="100" value={skill.level}
                  onChange={e => updateSkill(skill.id, 'level', Number(e.target.value))}
                  className="w-full accent-[#00D4FF] mt-2" />
              </div>
              <div>
                <label className="admin-label">Category</label>
                <select className="admin-input" value={skill.category} onChange={e => updateSkill(skill.id, 'category', e.target.value)}>
                  <option value="dev">Development</option>
                  <option value="data">Data</option>
                  <option value="security">Security</option>
                </select>
              </div>
            </div>
            <button onClick={() => removeSkill(skill.id)} className="admin-delete mt-3">Remove</button>
          </div>
        ))}
      </div>
      <button onClick={addSkill} className="btn-outline text-sm py-2">+ Add Skill</button>
      <AdminStyles />
    </Section>
  );
}

// ── TechStack Editor ──────────────────────────────────────────────────────
function TechStackEditor({ data, setData }) {
  const ts = data.techstack;
  const categories = [
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend & Cloud' },
    { key: 'databases', label: 'Databases & DevOps' },
    { key: 'cybersecurity', label: 'Cybersecurity' },
  ];

  const updateCat = (catKey, value) => {
    setData({ ...data, techstack: { ...ts, [catKey]: value.split(',').map(v => v.trim()).filter(Boolean) } });
  };

  return (
    <Section title="Tech Stack">
      <p className="text-[var(--text-muted)] text-sm mb-6">Enter technologies as a comma-separated list.</p>
      {categories.map(cat => (
        <Field key={cat.key} label={cat.label}>
          <input
            className="admin-input"
            value={(ts[cat.key] || []).join(', ')}
            onChange={e => updateCat(cat.key, e.target.value)}
          />
        </Field>
      ))}
      <AdminStyles />
    </Section>
  );
}

// ── Projects Editor ──────────────────────────────────────────────────────
function ProjectsEditor({ data, setData }) {
  const projects = data.projects;
  const updateProject = (id, key, val) => {
    setData({ ...data, projects: projects.map(p => p.id === id ? { ...p, [key]: val } : p) });
  };
  const addProject = () => {
    const newId = Math.max(...projects.map(p => p.id), 0) + 1;
    setData({ ...data, projects: [...projects, { id: newId, title: 'New Project', description: '', tags: [], github: '#', live: '', type: 'data' }] });
  };
  const removeProject = (id) => setData({ ...data, projects: projects.filter(p => p.id !== id) });

  return (
    <Section title="Projects">
      <div className="space-y-6 mb-6">
        {projects.map(project => (
          <div key={project.id} className="admin-card">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Field label="Title">
                <input className="admin-input" value={project.title} onChange={e => updateProject(project.id, 'title', e.target.value)} />
              </Field>
              <Field label="Type">
                <select className="admin-input" value={project.type} onChange={e => updateProject(project.id, 'type', e.target.value)}>
                  <option value="data">Data</option>
                  <option value="security">Security</option>
                </select>
              </Field>
            </div>
            <Field label="Description">
              <textarea className="admin-input min-h-20 resize-y" value={project.description}
                onChange={e => updateProject(project.id, 'description', e.target.value)} />
            </Field>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Field label="GitHub URL">
                <input className="admin-input" value={project.github} onChange={e => updateProject(project.id, 'github', e.target.value)} />
              </Field>
              <Field label="Live URL (optional)">
                <input className="admin-input" value={project.live} onChange={e => updateProject(project.id, 'live', e.target.value)} />
              </Field>
            </div>
            <Field label="Tags (comma-separated)" className="mt-4">
              <input className="admin-input" value={project.tags.join(', ')}
                onChange={e => updateProject(project.id, 'tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))} />
            </Field>
            <button onClick={() => removeProject(project.id)} className="admin-delete mt-4">Remove Project</button>
          </div>
        ))}
      </div>
      <button onClick={addProject} className="btn-outline text-sm py-2">+ Add Project</button>
      <AdminStyles />
    </Section>
  );
}

// ── Certifications Editor ──────────────────────────────────────────────────
function CertsEditor({ data, setData }) {
  const certs = data.certifications;
  const updateCert = (id, key, val) => {
    setData({ ...data, certifications: certs.map(c => c.id === id ? { ...c, [key]: val } : c) });
  };
  const addCert = () => {
    const newId = Math.max(...certs.map(c => c.id), 0) + 1;
    setData({ ...data, certifications: [...certs, { id: newId, name: 'New Certification', issuer: '', date: '', link: '#', badge: '🏆' }] });
  };
  const removeCert = (id) => setData({ ...data, certifications: certs.filter(c => c.id !== id) });

  return (
    <Section title="Certifications">
      <div className="space-y-4 mb-6">
        {certs.map(cert => (
          <div key={cert.id} className="admin-card">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Field label="Certificate Name">
                <input className="admin-input" value={cert.name} onChange={e => updateCert(cert.id, 'name', e.target.value)} />
              </Field>
              <Field label="Issuer">
                <input className="admin-input" value={cert.issuer} onChange={e => updateCert(cert.id, 'issuer', e.target.value)} />
              </Field>
              <Field label="Year">
                <input className="admin-input" value={cert.date} onChange={e => updateCert(cert.id, 'date', e.target.value)} />
              </Field>
              <Field label="Badge Emoji">
                <input className="admin-input" value={cert.badge} onChange={e => updateCert(cert.id, 'badge', e.target.value)} />
              </Field>
            </div>
            <Field label="Certificate Link">
              <input className="admin-input" value={cert.link} onChange={e => updateCert(cert.id, 'link', e.target.value)} />
            </Field>
            <button onClick={() => removeCert(cert.id)} className="admin-delete mt-4">Remove</button>
          </div>
        ))}
      </div>
      <button onClick={addCert} className="btn-outline text-sm py-2">+ Add Certification</button>
      <AdminStyles />
    </Section>
  );
}

// ── Shared UI components ──────────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-800 text-white mb-8 pb-4 border-b border-[var(--border)]">
        {title}<span className="text-[var(--accent)]">.</span>
      </h2>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function Field({ label, children, className = '' }) {
  return (
    <div className={className}>
      <label className="admin-label">{label}</label>
      {children}
    </div>
  );
}

function AdminStyles() {
  return (
    <style>{`
      .admin-input { width:100%; background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:10px 14px; color:white; font-family:'DM Sans',sans-serif; font-size:0.9rem; outline:none; transition:border-color 0.2s; }
      .admin-input:focus { border-color:var(--accent); }
      .admin-label { display:block; font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:var(--accent); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px; }
      .admin-card { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:20px; }
      .admin-delete { font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:#f87171; border:1px solid rgba(248,113,113,0.3); background:transparent; padding:5px 12px; border-radius:6px; cursor:pointer; transition:all 0.2s; }
      .admin-delete:hover { background:rgba(248,113,113,0.1); border-color:#f87171; }
    `}</style>
  );
}
