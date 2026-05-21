import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: '⚡',
    title: 'AI UI Generator',
    desc: 'Describe any interface in plain English. Get pixel-perfect React + Tailwind code instantly.',
    tags: ['Landing pages', 'Dashboards', 'Mobile UI', 'Admin panels'],
    gradient: 'from-purple-500/20 to-blue-500/10',
  },
  {
    icon: '👁️',
    title: 'Live Preview Engine',
    desc: 'See your design render in real-time across desktop, tablet, and mobile breakpoints.',
    tags: ['Desktop', 'Tablet', 'Mobile', 'Dark/Light mode'],
    gradient: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    icon: '🧠',
    title: 'AI Design Analyzer',
    desc: 'Upload any screenshot — AI audits UX, accessibility, color contrast, and conversion rate.',
    tags: ['UX Score', 'A11y Check', 'CRO Tips', 'Color Analysis'],
    gradient: 'from-violet-500/20 to-purple-500/10',
  },
  {
    icon: '📦',
    title: 'Smart Export System',
    desc: 'Export production-ready code in your preferred format — React, HTML, Figma JSON.',
    tags: ['React', 'Tailwind', 'HTML/CSS', 'Figma JSON'],
    gradient: 'from-indigo-500/20 to-blue-500/10',
  },
  {
    icon: '🎨',
    title: 'Design System Builder',
    desc: 'Auto-generate a complete design system — tokens, typography, components, spacing.',
    tags: ['Color tokens', 'Typography', 'Components', 'Spacing scale'],
    gradient: 'from-pink-500/20 to-purple-500/10',
  },
  {
    icon: '🔄',
    title: 'AI Iteration Engine',
    desc: 'Refine your design with follow-up prompts. "Make it more minimal" — and it adapts.',
    tags: ['Prompt refinement', 'Version history', 'A/B variants', 'Undo/Redo'],
    gradient: 'from-emerald-500/20 to-blue-500/10',
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-32 px-4" id="features">
      {/* Section label */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
          style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}
        >
          <span className="text-xs font-medium text-purple-400 uppercase tracking-widest">Features</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-white leading-tight"
        >
          Everything you need to<br />
          <span className="gradient-text">design at light speed</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-white/40 text-lg max-w-xl mx-auto"
        >
          From prompt to production in seconds. No design skills required.
        </motion.p>
      </div>

      {/* Features grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass rounded-2xl p-6 group cursor-default relative overflow-hidden"
          >
            {/* Gradient overlay on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

            <div className="relative z-10">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4">{f.desc}</p>
              <div className="flex flex-wrap gap-2">
                {f.tags.map(tag => (
                  <span key={tag}
                    className="text-xs px-2 py-1 rounded-md text-white/50"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
