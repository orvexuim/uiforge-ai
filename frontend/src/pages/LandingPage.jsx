import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import LiveDemoSection from '../components/sections/LiveDemoSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import PricingSection from '../components/sections/PricingSection';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';

export default function LandingPage() {
  return (
    <div className="noise">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <LiveDemoSection />
        <ShowcaseSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

// Inline Showcase Section
function ShowcaseSection() {
  const showcases = [
    { label: 'Ecommerce Dark', color: '#1a0533', accent: '#8B5CF6' },
    { label: 'SaaS Dashboard', color: '#030712', accent: '#3B82F6' },
    { label: 'Mobile Banking', color: '#0a0a0a', accent: '#10B981' },
    { label: 'Portfolio Site', color: '#111827', accent: '#F59E0B' },
  ];

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Built with <span className="gradient-text">UIForge AI</span>
          </h2>
          <p className="text-white/40 mt-4">Real designs from real users — generated in seconds</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {showcases.map((s, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '3/4', background: s.color, border: '1px solid rgba(255,255,255,0.06)' }}>
              {/* Fake UI mockup */}
              <div className="p-4 h-full flex flex-col">
                <div className="h-2 w-16 rounded-full mb-3" style={{ background: s.accent, opacity: 0.7 }} />
                <div className="h-1.5 w-20 rounded-full mb-1 bg-white/10" />
                <div className="h-1.5 w-14 rounded-full mb-4 bg-white/10" />
                <div className="flex-1 rounded-xl" style={{ background: `${s.accent}15` }} />
                <div className="mt-3 flex gap-2">
                  <div className="h-7 flex-1 rounded-lg" style={{ background: s.accent, opacity: 0.5 }} />
                  <div className="h-7 flex-1 rounded-lg bg-white/5" />
                </div>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }}>
                <span className="text-xs font-semibold text-white">{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
