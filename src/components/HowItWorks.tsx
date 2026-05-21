import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ClipboardList, Map, Hammer, Rocket } from 'lucide-react';

const steps = [
  { icon: ClipboardList, emoji: '📋', title: 'Tell Me Your Quest', desc: 'Share your business problem, goals, and what you want to automate.' },
  { icon: Map, emoji: '🗺️', title: 'I Map The Strategy', desc: 'I analyze your workflow, design the solution, and present a clear plan.' },
  { icon: Hammer, emoji: '⚒️', title: 'I Build & Test', desc: 'I develop your bot/automation, test rigorously, and refine until perfect.' },
  { icon: Rocket, emoji: '🚀', title: 'Deploy & Support', desc: 'Launch your automation live with documentation and ongoing support.' },
];

export default function HowItWorks() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            Quest Accepted → <span className="gradient-text">Quest Complete</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            A simple, transparent process from start to finish.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px" style={{
            backgroundImage: isDark
              ? 'repeating-linear-gradient(to right, #00ff88 0px, #00ff88 8px, transparent 8px, transparent 16px)'
              : 'repeating-linear-gradient(to right, #059669 0px, #059669 8px, transparent 8px, transparent 16px)',
            opacity: 0.4
          }} />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center scroll-reveal" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold relative z-10"
                    style={{ background: isDark ? 'rgba(0,255,136,0.15)' : 'rgba(5,150,105,0.15)', border: `2px solid ${isDark ? 'rgba(0,255,136,0.3)' : 'rgba(5,150,105,0.3)'}` }}>
                    <Icon size={28} style={{ color: isDark ? '#00ff88' : '#059669' }} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-20"
                    style={{ background: 'linear-gradient(135deg, #00ff88, #10b981)', color: '#050505' }}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
                  {step.emoji} {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
