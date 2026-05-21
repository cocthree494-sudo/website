import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "NPC built a Telegram bot for my store that handles orders 24/7. My sales process is fully automated now. Absolute game-changer!",
    name: 'Alex Rahman',
    role: 'E-commerce Owner',
    initials: 'AR',
  },
  {
    quote: "The n8n automation workflow NPC created saves my team 20+ hours every week. Worth every penny.",
    name: 'Sarah Mitchell',
    role: 'Marketing Agency CEO',
    initials: 'SM',
  },
  {
    quote: "I needed a complex WhatsApp bot with AI — NPC delivered beyond expectations in just 4 days. Highly recommend!",
    name: 'Dr. Karim',
    role: 'Clinic Manager',
    initials: 'DK',
  },
  {
    quote: "Our Discord server was chaos. NPC's bot brought order, automation, and a 90% spam reduction. Legendary work!",
    name: 'Jake Chen',
    role: 'Community Manager',
    initials: 'JC',
  },
];

export default function Testimonials() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            What The Players Say About <span className="gradient-text">This NPC</span>
          </h2>
        </div>

        <div
          className="relative overflow-hidden scroll-reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ transform: `translateX(-${current * 100}%)` }}>
            {testimonials.map((t, i) => (
              <div key={i} className="w-full flex-shrink-0 px-2">
                <div className="glass-card p-8 md:p-10 max-w-3xl mx-auto text-center" style={{ cursor: 'default' }}>
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[0,1,2,3,4].map(j => (
                      <Star key={j} size={18} fill={isDark ? '#00ff88' : '#059669'} stroke={isDark ? '#00ff88' : '#059669'} />
                    ))}
                  </div>
                  <p className="text-lg md:text-xl leading-relaxed mb-8 italic" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>
                    "{t.quote}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: 'linear-gradient(135deg, #00ff88, #06b6d4)', color: '#050505' }}>
                      {t.initials}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold" style={{ color: isDark ? '#fff' : '#0f172a', fontFamily: 'Space Grotesk' }}>{t.name}</div>
                      <div className="text-sm" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: i === current
                      ? (isDark ? '#00ff88' : '#059669')
                      : (isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'),
                    width: i === current ? '24px' : '8px'
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent(prev => (prev + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
