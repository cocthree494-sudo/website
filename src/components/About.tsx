import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Bot } from 'lucide-react';

const skills = ['Bot Development', 'AI Integration', 'Workflow Automation', 'Problem Solving', 'API Architecture', 'Data Extraction'];

export default function About() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  return (
    <section id="about" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            About <span className="gradient-text">The NPC</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo placeholder */}
          <div className="flex justify-center scroll-reveal">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden"
                style={{
                  border: `3px solid ${isDark ? 'rgba(0,255,136,0.3)' : 'rgba(5,150,105,0.3)'}`,
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(0,255,136,0.05), rgba(6,182,212,0.05))'
                    : 'linear-gradient(135deg, rgba(5,150,105,0.05), rgba(8,145,178,0.05))',
                }}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <Bot size={80} style={{ color: isDark ? 'rgba(0,255,136,0.3)' : 'rgba(5,150,105,0.3)' }} className="mx-auto mb-4" />
                    <div className="text-6xl font-bold opacity-20" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#00ff88' : '#059669' }}>?</div>
                  </div>
                </div>
              </div>
              {/* Decorative border glow */}
              <div className="absolute -inset-1 rounded-2xl opacity-20 -z-10" style={{ background: 'linear-gradient(135deg, #00ff88, #06b6d4)', filter: 'blur(20px)' }} />
            </div>
          </div>

          {/* Content */}
          <div className="scroll-reveal" style={{ transitionDelay: '200ms' }}>
            <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
              I'm NPC — <span className="gradient-text">None Playable Character</span>
            </h3>
            <p className="text-lg font-medium mb-6" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>
              But in this world, I'm the most valuable character you'll ever meet.
            </p>

            <div className="space-y-4 mb-8" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              <p className="leading-relaxed">
                While most players are busy in the game, I work behind the scenes building the systems that make
                everything run. I specialize in bots, AI, and automation — turning chaotic manual processes into
                smooth, automated machines.
              </p>
              <p className="leading-relaxed">
                With 2+ years of experience, I've built 150+ bots, served clients across 15+ countries, and
                automated thousands of hours of manual work.
              </p>
              <p className="leading-relaxed font-medium" style={{ color: isDark ? '#00ff88' : '#059669' }}>
                My mission? Make your business play itself.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="glass-card !rounded-full px-4 py-2 text-sm font-medium !transform-none"
                  style={{ color: isDark ? '#e2e8f0' : '#334155', cursor: 'default' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
