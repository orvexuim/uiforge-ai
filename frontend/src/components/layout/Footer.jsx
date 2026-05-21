export default function Footer() {
  return (
    <footer className="relative py-16 px-4 mt-8"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L9.09 9.09 2 12l7.09 2.91L12 22l2.91-7.09L22 12l-7.09-2.91z"/>
                </svg>
              </div>
              <span className="font-black text-white text-lg">UIForge <span className="text-purple-400">AI</span></span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed max-w-xs">
              The AI-powered design platform for modern teams. From prompt to production in seconds.
            </p>
            <div className="flex gap-3 mt-5">
              {['𝕏', '◈', '▷', '⬡'].map((icon, i) => (
                <a key={i} href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/70 transition-colors text-sm"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'Live Demo', 'Templates', 'Changelog', 'Roadmap'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press Kit'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'] },
          ].map(col => (
            <div key={col.title}>
              <div className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">{col.title}</div>
              <div className="space-y-3">
                {col.links.map(link => (
                  <a key={link} href="#"
                    className="block text-sm text-white/40 hover:text-white/70 transition-colors">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs text-white/20">© 2026 UIForge AI. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-white/20">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
