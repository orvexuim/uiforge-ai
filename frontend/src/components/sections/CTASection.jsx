import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-12 text-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(59,130,246,0.1) 100%)',
            border: '1px solid rgba(139,92,246,0.25)',
            boxShadow: '0 0 80px rgba(139,92,246,0.1)',
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
              style={{ background: 'rgba(139,92,246,0.12)' }} />
          </div>

          <div className="relative z-10">
            <div className="text-5xl mb-6">⚡</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              Start building beautiful<br />UI <span className="gradient-text">right now</span>
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
              Join 12,000+ designers and developers who ship faster with UIForge AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/signup"
                className="btn-primary px-8 py-4 rounded-xl text-white font-bold text-base inline-flex items-center justify-center gap-2">
                Get Started Free
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a href="#demo"
                className="px-8 py-4 rounded-xl font-semibold text-base text-white/70 hover:text-white transition inline-flex items-center justify-center gap-2"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                View Live Demo
              </a>
            </div>
            <p className="mt-5 text-xs text-white/20">No credit card required · Free plan available · Cancel anytime</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
