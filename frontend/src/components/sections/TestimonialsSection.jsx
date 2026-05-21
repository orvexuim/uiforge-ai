import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: "UIForge completely changed my workflow. I prototype in minutes what used to take days in Figma.",
    name: "Sarah Chen",
    role: "Product Designer @ Stripe",
    avatar: "SC",
    gradient: "from-purple-500 to-pink-500",
    stars: 5,
  },
  {
    quote: "The React code it generates is actually clean. I use it as a starting point and it saves me hours every single day.",
    name: "Marcus Rivera",
    role: "Senior Frontend Engineer",
    avatar: "MR",
    gradient: "from-blue-500 to-cyan-500",
    stars: 5,
  },
  {
    quote: "I'm not a designer, I'm a founder. UIForge lets me create landing pages that look like they're built by a $500/hr design agency.",
    name: "Alex Kim",
    role: "Founder @ Launchfast",
    avatar: "AK",
    gradient: "from-emerald-500 to-teal-500",
    stars: 5,
  },
  {
    quote: "The AI design analyzer caught accessibility issues I never would have spotted. My UX scores went up 40%.",
    name: "Priya Sharma",
    role: "UX Lead @ Notion",
    avatar: "PS",
    gradient: "from-orange-500 to-red-500",
    stars: 5,
  },
  {
    quote: "Shipped 3 client websites in one week using UIForge. My clients think I have a full design team.",
    name: "Jordan Lee",
    role: "Freelance Developer",
    avatar: "JL",
    gradient: "from-violet-500 to-purple-500",
    stars: 5,
  },
  {
    quote: "The Tailwind output is production-ready. Responsive, dark mode, animations — all included. Unbelievable.",
    name: "Tom Walsh",
    role: "CTO @ Buildspace",
    avatar: "TW",
    gradient: "from-pink-500 to-rose-500",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-32 px-4 overflow-hidden" id="testimonials">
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
            <span className="text-xs font-medium text-purple-400 uppercase tracking-widest">Testimonials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Loved by <span className="gradient-text">12,000+ creators</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-6 relative overflow-hidden group"
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-6">"{t.quote}"</p>

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/30">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-5"
        >
          {[
            { value: '12K+', label: 'Active users' },
            { value: '50K+', label: 'UIs generated' },
            { value: '4.9/5', label: 'Average rating' },
            { value: '< 8s', label: 'Generation time' },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center">
              <div className="text-3xl font-black gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-white/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
