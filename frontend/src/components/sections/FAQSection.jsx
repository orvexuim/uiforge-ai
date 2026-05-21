import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: "How does UIForge AI work?",
    a: "You describe an interface in plain English. Our AI (powered by GPT-4) analyzes your prompt, generates a complete design system, and produces production-ready React + Tailwind code with a live preview — all in under 10 seconds."
  },
  {
    q: "Is the generated code production-ready?",
    a: "Yes. The code follows best practices — responsive, semantic HTML, accessible, and clean component structure. Most users copy it directly into their projects with minimal modification."
  },
  {
    q: "Can I export to Figma?",
    a: "Pro and Team plans support Figma JSON export. You can import the generated structure directly into Figma as a file and continue refining there."
  },
  {
    q: "What's the difference between Free and Pro?",
    a: "Free gives you 5 generations per day with HTML export. Pro gives you unlimited generations, React/Tailwind/Figma export, AI Design Analyzer, 200+ premium templates, and 3x faster generation."
  },
  {
    q: "Can I use UIForge for client work?",
    a: "Absolutely. Pro and Team plans include commercial usage rights. Many agencies use UIForge to dramatically speed up their client delivery pipeline."
  },
  {
    q: "Is there an API available?",
    a: "Yes — the Team plan includes API access (10,000 requests/month). Enterprise plans can get white-label API access for embedding UIForge into your own products."
  },
  {
    q: "How is my data handled?",
    a: "Your prompts and generated designs are stored securely. We never train our models on your designs without explicit consent. Pro and above plans can request data deletion at any time."
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="rounded-xl overflow-hidden"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="text-white/80 font-medium text-sm md:text-base">{faq.q}</span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 ml-4 w-5 h-5 rounded-full flex items-center justify-center"
          style={{ background: open ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.06)' }}
        >
          <svg className="w-3 h-3 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-5 text-sm text-white/40 leading-relaxed"
              style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="pt-4">{faq.a}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="relative py-32 px-4" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}
          >
            <span className="text-xs font-medium text-purple-400 uppercase tracking-widest">FAQ</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Common <span className="gradient-text">questions</span>
          </motion.h2>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
        </div>
      </div>
    </section>
  );
}
