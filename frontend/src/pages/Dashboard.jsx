import { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_PROJECTS = [
  { id: 1, name: 'Luxury Ecommerce', prompt: 'Dark mode luxury store landing page', thumb: '#1a0533', accent: '#8B5CF6', date: '2 hours ago', exports: 3 },
  { id: 2, name: 'SaaS Dashboard', prompt: 'Analytics dashboard with charts', thumb: '#030712', accent: '#3B82F6', date: 'Yesterday', exports: 1 },
  { id: 3, name: 'Mobile Banking App', prompt: 'Fintech mobile app UI', thumb: '#0a1a0a', accent: '#10B981', date: '3 days ago', exports: 5 },
  { id: 4, name: 'Portfolio 2026', prompt: 'Creative agency portfolio', thumb: '#1a1a0a', accent: '#F59E0B', date: 'Last week', exports: 2 },
];

export default function Dashboard() {
  const [view, setView] = useState('grid');
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-60 flex flex-col py-6 px-3"
        style={{ background: '#080810', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-3 mb-8">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
            style={{ background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>✦</div>
          <span className="font-black text-white text-base">UIForge <span className="text-purple-400">AI</span></span>
        </div>

        {/* New Generation CTA */}
        <button className="btn-primary w-full py-2.5 rounded-xl text-sm font-semibold text-white mb-6 flex items-center justify-center gap-2">
          <span>+</span> New Design
        </button>

        {/* Nav items */}
        {[
          { icon: '⊞', label: 'Projects', key: 'projects' },
          { icon: '⚡', label: 'Generate', key: 'generate' },
          { icon: '🧠', label: 'Analyzer', key: 'analyze' },
          { icon: '📦', label: 'Exports', key: 'exports' },
          { icon: '📊', label: 'Usage', key: 'usage' },
        ].map(item => (
          <button key={item.key} onClick={() => setActiveTab(item.key)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-1 transition-all ${
              activeTab === item.key
                ? 'bg-purple-500/10 text-purple-300'
                : 'text-white/40 hover:text-white/70 hover:bg-white/[0.03]'
            }`}>
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}

        {/* Bottom: Usage */}
        <div className="mt-auto mx-1">
          <div className="p-3 rounded-xl" style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.1)' }}>
            <div className="text-xs text-white/40 mb-1.5">Free plan · 3/5 generations used</div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/5 rounded-full" style={{ background: 'linear-gradient(90deg,#8B5CF6,#3B82F6)' }} />
            </div>
            <button className="mt-2.5 w-full py-1.5 rounded-lg text-xs font-semibold text-purple-300"
              style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.15)' }}>
              Upgrade to Pro →
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-10 h-14 flex items-center justify-between px-8"
          style={{ background: 'rgba(5,5,8,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <h1 className="text-base font-bold text-white">My Projects</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/30"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Search projects...</span>
            </div>
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
              SA
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Projects', value: '12', icon: '⊞' },
              { label: 'Generations', value: '47', icon: '⚡' },
              { label: 'Exports', value: '23', icon: '📦' },
              { label: 'Saved', value: '8.2k', icon: '⭐' },
            ].map(stat => (
              <div key={stat.label} className="glass rounded-xl p-4">
                <div className="text-lg mb-2">{stat.icon}</div>
                <div className="text-2xl font-black text-white mb-0.5">{stat.value}</div>
                <div className="text-xs text-white/30">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Projects header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-white/70">Recent Projects</h2>
            <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
              {['grid', 'list'].map(v => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-2.5 py-1.5 rounded-md text-xs transition-all ${
                    view === v ? 'bg-purple-500/20 text-purple-300' : 'text-white/30'
                  }`}>
                  {v === 'grid' ? '⊞' : '≡'}
                </button>
              ))}
            </div>
          </div>

          {/* Project cards */}
          <div className={view === 'grid' ? 'grid grid-cols-2 xl:grid-cols-4 gap-4' : 'space-y-3'}>
            {MOCK_PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group glass rounded-2xl overflow-hidden cursor-pointer hover:border-purple-500/20 transition-all"
              >
                {/* Thumbnail */}
                <div className="h-32 relative overflow-hidden" style={{ background: project.thumb }}>
                  <div className="absolute inset-0 p-3 flex flex-col">
                    <div className="h-1.5 w-12 rounded-full mb-1.5" style={{ background: project.accent, opacity: 0.6 }} />
                    <div className="h-1 w-16 rounded-full bg-white/10 mb-1" />
                    <div className="h-1 w-10 rounded-full bg-white/10 mb-3" />
                    <div className="flex-1 rounded-lg" style={{ background: `${project.accent}20` }} />
                  </div>
                  {/* Hover actions */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(0,0,0,0.6)' }}>
                    <button className="px-3 py-1.5 rounded-lg bg-white/10 text-xs text-white font-medium hover:bg-white/20">Open</button>
                    <button className="px-3 py-1.5 rounded-lg text-xs text-white font-medium"
                      style={{ background: 'rgba(139,92,246,0.3)', border: '1px solid rgba(139,92,246,0.4)' }}>
                      Export
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="font-semibold text-white text-sm mb-1">{project.name}</div>
                  <div className="text-xs text-white/30 truncate mb-2">{project.prompt}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/20">{project.date}</span>
                    <span className="text-xs text-white/20">{project.exports} exports</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
