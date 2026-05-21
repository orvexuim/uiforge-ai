import { useState } from 'react';
import { motion } from 'framer-motion';

const PLANS = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    desc: 'Perfect to get started',
    badge: null,
    features: [
      '5 AI generations / day',
      'HTML + CSS export',
      'Desktop preview',
      'Basic templates',
      '3 saved projects',
      'Community support',
    ],
    disabled: ['React/Tailwind export', 'AI Design Analyzer', 'Priority AI', 'Team workspace'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: { monthly: 29, yearly: 19 },
    desc: 'For serious designers & devs',
    badge: 'Most Popular',
    features: [
      'Unlimited generations',
      'React + Tailwind export',
      'All preview modes',
      'AI Design Analyzer',
      'Premium templates (200+)',
      'Figma JSON export',
      'Priority AI (3x faster)',
      'Unlimited projects',
      'Version history',
    ],
    disabled: ['Team workspace', 'API access'],
    cta: 'Start Pro Trial',
    highlight: true,
  },
  {
    name: 'Team',
    price: { monthly: 79, yearly: 59 },
    desc: 'For design teams & agencies',
    badge: null,
    features: [
      'Everything in Pro',
      'Team workspace (10 seats)',
      'API access (10k req/mo)',
      'White-label exports',
      'Custom design system',
      'Advanced analytics',
      'Slack integration',
      'Dedicated support',
      'SLA guarantee',
    ],
    disabled: [],
    cta: 'Start Team Trial',
    highlight: false,
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section className="relative py-32 px-4" id="pricing">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}
          >
            <span className="text-xs font-medium text-purple-400 uppercase tracking-widest">Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Simple, honest <span className="gradient-text">pricing</span>
          </motion.h2>
          <p className="text-white/40 text-lg mb-8">No hidden fees. Cancel anytime.</p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                billing === 'monthly' ? 'bg-purple-500/20 text-purple-300' : 'text-white/40 hover:text-white/70'
              }`}
            >Monthly</button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                billing === 'yearly' ? 'bg-purple-500/20 text-purple-300' : 'text-white/40 hover:text-white/70'
              }`}
            >
              Yearly
              <span className="text-xs px-1.5 py-0.5 rounded bg-green-500/20 text-green-400">-35%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl p-7 flex flex-col"
              style={plan.highlight ? {
                background: 'rgba(139,92,246,0.08)',
                border: '1px solid rgba(139,92,246,0.3)',
                boxShadow: '0 0 40px rgba(139,92,246,0.1)',
              } : {
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <div className="text-sm text-white/40 mb-1">{plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-black text-white">${plan.price[billing]}</span>
                  <span className="text-white/30 text-sm pb-2">/mo</span>
                </div>
                {billing === 'yearly' && plan.price.yearly > 0 && (
                  <div className="text-xs text-green-400">Billed ${plan.price.yearly * 12}/yr · Save ${(plan.price.monthly - plan.price.yearly) * 12}/yr</div>
                )}
                <p className="text-white/40 text-sm mt-2">{plan.desc}</p>
              </div>

              <button className={`w-full py-3.5 rounded-xl font-semibold text-sm mb-7 transition-all ${
                plan.highlight
                  ? 'btn-primary text-white'
                  : 'text-white/70 hover:text-white hover:border-white/20'
              }`}
              style={!plan.highlight ? { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' } : {}}
              >
                {plan.cta}
              </button>

              <div className="flex-1 space-y-3">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center gap-3 text-sm text-white/70">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(139,92,246,0.2)' }}>
                      <svg className="w-2.5 h-2.5 text-purple-400" fill="currentColor" viewBox="0 0 12 12">
                        <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                      </svg>
                    </div>
                    {f}
                  </div>
                ))}
                {plan.disabled.map(f => (
                  <div key={f} className="flex items-center gap-3 text-sm text-white/20">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <span className="text-[10px]">—</span>
                    </div>
                    {f}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <div className="font-bold text-white mb-1">Enterprise & White-Label</div>
            <div className="text-white/40 text-sm">Custom pricing for large teams, API whitelabeling, and dedicated infrastructure.</div>
          </div>
          <button className="flex-shrink-0 px-6 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white transition"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            Contact Sales →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
