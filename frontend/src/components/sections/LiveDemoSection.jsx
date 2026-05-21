import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PREVIEW_MODES = [
  { id: 'desktop', icon: '🖥️', label: 'Desktop', width: '100%' },
  { id: 'tablet', icon: '📱', label: 'Tablet', width: '768px' },
  { id: 'mobile', icon: '📲', label: 'Mobile', width: '375px' },
];

const SAMPLE_HTML = `
<div style="
  min-height:100vh;
  background:linear-gradient(135deg,#0a0a12 0%,#0d0820 100%);
  font-family:Inter,sans-serif;
  color:#fff;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding:40px 20px;
">
  <div style="
    display:inline-flex;align-items:center;gap:8px;
    padding:6px 14px;border-radius:999px;
    background:rgba(139,92,246,0.1);
    border:1px solid rgba(139,92,246,0.2);
    font-size:12px;color:#A78BFA;margin-bottom:24px;
  ">✦ Luxury Collection 2026</div>
  <h1 style="
    font-size:clamp(32px,6vw,72px);
    font-weight:900;
    text-align:center;
    line-height:1.05;
    margin-bottom:20px;
    background:linear-gradient(135deg,#E9D5FF,#BFDBFE);
    -webkit-background-clip:text;
    -webkit-text-fill-color:transparent;
  ">Redefine Your<br>Style Universe</h1>
  <p style="color:rgba(255,255,255,0.4);text-align:center;max-width:500px;line-height:1.7;margin-bottom:36px;font-size:16px;">
    Curated luxury pieces that tell your story. Discover the new collection.
  </p>
  <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
    <button style="
      padding:14px 32px;border-radius:12px;border:none;cursor:pointer;
      background:linear-gradient(135deg,#8B5CF6,#3B82F6);
      color:#fff;font-weight:700;font-size:15px;
    ">Shop Now →</button>
    <button style="
      padding:14px 32px;border-radius:12px;cursor:pointer;
      background:rgba(255,255,255,0.04);
      border:1px solid rgba(255,255,255,0.08);
      color:#fff;font-weight:500;font-size:15px;
    ">Explore Collection</button>
  </div>
  <div style="
    margin-top:60px;
    display:grid;grid-template-columns:repeat(3,1fr);gap:16px;
    width:100%;max-width:700px;
  ">
    ${['Monique Noire', 'Azure Dream', 'Velvet Rush'].map((n,i) => `
    <div style="
      border-radius:16px;overflow:hidden;
      background:rgba(255,255,255,0.03);
      border:1px solid rgba(255,255,255,0.06);
      padding:20px;
    ">
      <div style="
        height:120px;border-radius:10px;margin-bottom:12px;
        background:linear-gradient(135deg,hsl(${250+i*25},60%,20%),hsl(${220+i*25},70%,25%));
      "></div>
      <div style="font-size:14px;font-weight:600;color:rgba(255,255,255,0.9)">${n}</div>
      <div style="font-size:13px;color:rgba(255,255,255,0.3);margin-top:4px">$${[299,449,189][i]}</div>
    </div>`).join('')}
  </div>
</div>`;

export default function LiveDemoSection() {
  const [mode, setMode] = useState('desktop');
  const [activeTab, setActiveTab] = useState('preview');
  const currentMode = PREVIEW_MODES.find(m => m.id === mode);

  const REACT_CODE = `export default function LuxuryLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br
      from-[#0a0a12] to-[#0d0820]
      flex flex-col items-center justify-center
      text-white p-10">
      
      {/* Badge */}
      <div className="flex items-center gap-2 px-4 py-1.5
        rounded-full border border-purple-500/20
        bg-purple-500/10 text-purple-300 text-xs mb-6">
        ✦ Luxury Collection 2026
      </div>

      {/* Headline */}
      <h1 className="text-7xl font-black text-center
        leading-[1.05] mb-5 bg-gradient-to-r
        from-purple-200 to-blue-200
        bg-clip-text text-transparent">
        Redefine Your<br/>Style Universe
      </h1>

      {/* CTA */}
      <div className="flex gap-3 mt-9">
        <button className="px-8 py-3.5 rounded-xl
          bg-gradient-to-r from-purple-500 to-blue-500
          font-bold text-white hover:shadow-2xl
          hover:shadow-purple-500/30 transition-all">
          Shop Now →
        </button>
        <button className="px-8 py-3.5 rounded-xl
          border border-white/10 bg-white/5
          font-medium hover:bg-white/10 transition">
          Explore Collection
        </button>
      </div>
    </div>
  );
}`;

  return (
    <section className="relative py-32 px-4" id="demo">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}
          >
            <span className="text-xs font-medium text-purple-400 uppercase tracking-widest">Live Demo</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            See the magic <span className="gradient-text">in action</span>
          </motion.h2>
        </div>

        {/* Demo Window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 0 0 1px rgba(139,92,246,0.15), 0 60px 120px rgba(0,0,0,0.8)' }}
        >
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
            {/* Traffic lights */}
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>

            {/* View mode switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)' }}>
              {PREVIEW_MODES.map(m => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    mode === m.id
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {m.icon} {m.label}
                </button>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)' }}>
              {['preview', 'code'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                    activeTab === tab
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {tab === 'preview' ? '👁️ Preview' : '💻 Code'}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="relative overflow-hidden" style={{ minHeight: '500px', background: '#0a0a12' }}>
            <AnimatePresence mode="wait">
              {activeTab === 'preview' ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-center items-start py-6 min-h-[500px]"
                  style={{ background: 'rgba(0,0,0,0.2)' }}
                >
                  <motion.div
                    animate={{ width: currentMode.width }}
                    transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                    style={{ maxWidth: '100%', overflow: 'hidden', borderRadius: '12px',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
                  >
                    <iframe
                      srcDoc={`<html><head><style>*{margin:0;padding:0;box-sizing:border-box;}</style></head><body>${SAMPLE_HTML}</body></html>`}
                      style={{ width: '100%', height: '500px', border: 'none', display: 'block' }}
                      title="UI Preview"
                    />
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 overflow-auto"
                  style={{ minHeight: '500px', fontFamily: 'Menlo, Monaco, monospace', fontSize: '13px' }}
                >
                  <pre className="text-green-300/80 leading-relaxed">{REACT_CODE}</pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
