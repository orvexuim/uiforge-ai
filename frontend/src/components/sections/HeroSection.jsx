import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DEMO_PROMPTS = [
  "Create a luxury ecommerce landing page in dark mode...",
  "Build a SaaS dashboard with analytics charts...",
  "Design a minimalist portfolio for a creative agency...",
  "Generate a mobile banking app UI with glassmorphism...",
  "Create an AI startup landing page with neon accents...",
];

export default function HeroSection() {
  const [prompt, setPrompt] = useState('');
  const [demoIndex, setDemoIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  // Typewriter effect for placeholder cycling
  useEffect(() => {
    const currentPrompt = DEMO_PROMPTS[demoIndex];
    if (charIndex < currentPrompt.length) {
      const timeout = setTimeout(() => setCharIndex(c => c + 1), 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setDemoIndex(i => (i + 1) % DEMO_PROMPTS.length);
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, demoIndex]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl"
        style={{ background: 'rgba(59,130,246,0.08)' }} />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full blur-3xl"
        style={{ background: 'rgba(139,92,246,0.08)' }} />

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 flex items-center gap-2 px-4 py-2 rounded-full glass"
      >
        <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
        <span className="text-sm text-purple-300 font-medium">Powered by GPT-4 Vision</span>
        <span className="text-xs text-white/30 ml-1">→ New: Design Analyzer</span>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-center px-4 mb-6"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight">
          <span className="text-white">Design UI with</span>
          <br />
          <span className="gradient-text">Pure Imagination</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          Describe any interface. Get production-ready React + Tailwind code,
          live preview, and a complete design system — in seconds.
        </p>
      </motion.div>

      {/* Prompt Input */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="w-full max-w-3xl px-4"
      >
        <div className="relative glass rounded-2xl p-1.5 shadow-2xl"
          style={{ boxShadow: '0 0 0 1px rgba(139,92,246,0.2), 0 40px 80px rgba(0,0,0,0.6)' }}>
          <div className="flex items-end gap-3 p-4">
            {/* Sparkle icon */}
            <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)' }}>
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L9.09 9.09 2 12l7.09 2.91L12 22l2.91-7.09L22 12l-7.09-2.91z"/>
              </svg>
            </div>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder={DEMO_PROMPTS[demoIndex].slice(0, charIndex)}
              className="flex-1 bg-transparent text-white/90 placeholder-white/20 resize-none outline-none text-base leading-relaxed min-h-[60px] max-h-[160px]"
              rows={2}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }}
            />
            <motion.button
              onClick={handleGenerate}
              whileTap={{ scale: 0.97 }}
              disabled={isGenerating}
              className="btn-primary flex-shrink-0 px-6 py-3 rounded-xl text-white font-semibold text-sm relative z-10"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Generate
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              )}
            </motion.button>
          </div>
          {/* Bottom bar with prompt examples */}
          <div className="px-4 pb-3 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-white/20">Try:</span>
            {['Dark dashboard', 'SaaS landing', 'Mobile app', 'Portfolio'].map(tag => (
              <button key={tag} onClick={() => setPrompt(`Create a ${tag.toLowerCase()} UI`)}
                className="text-xs px-2.5 py-1 rounded-md text-purple-300/70 hover:text-purple-300 transition-colors"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.12)' }}>
                {tag}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Social proof */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-10 flex items-center gap-6 text-sm text-white/30"
      >
        <span className="flex items-center gap-2">
          <span className="text-white/60 font-semibold">12,000+</span> designers
        </span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span className="flex items-center gap-2">
          <span className="text-white/60 font-semibold">50,000+</span> UIs generated
        </span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <div className="flex -space-x-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-7 h-7 rounded-full border-2 border-black/80"
              style={{ background: `hsl(${i * 60 + 250}, 70%, 60%)` }} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
