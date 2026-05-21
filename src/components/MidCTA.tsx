import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function MidCTA() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden scroll-reveal" style={{ cursor: 'default' }}>
          {/* Background gradient */}
          <div className="absolute inset-0 opacity-10" style={{ background: 'linear-gradient(135deg, #00ff88, #06b6d4)' }} />
          <div className="relative z-10">
            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
              Ready to <span className="gradient-text">Automate Your Business?</span>
            </h2>
            <p className="text-base md:text-lg mb-8 max-w-xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              Let this NPC handle the boring stuff while you level up. In a world full of players, this NPC automates everything.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => handleClick('#booking')} className="btn-primary text-base">
                Start a Project <ArrowRight size={18} />
              </button>
              <a href="https://wa.me/8801XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="btn-secondary text-base">
                <MessageCircle size={18} /> WhatsApp Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
