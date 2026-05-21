import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'E-commerce Order Bot',
    client: 'Online Fashion Store',
    desc: 'Telegram bot for automated order processing, inventory tracking, and customer notifications.',
    tech: ['Telegram API', 'Python', 'MongoDB'],
    result: '↑ 70% faster order processing',
    gradient: 'linear-gradient(135deg, #00ff88, #06b6d4)',
  },
  {
    title: 'AI Customer Support System',
    client: 'SaaS Startup',
    desc: 'ChatGPT-powered support bot handling 500+ queries/day with context-aware responses.',
    tech: ['OpenAI API', 'Node.js', 'PostgreSQL'],
    result: '↓ 60% support costs',
    gradient: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
  },
  {
    title: 'Lead Generation Pipeline',
    client: 'Marketing Agency',
    desc: 'n8n workflow scraping leads, enriching data, and pushing to CRM automatically.',
    tech: ['n8n', 'REST APIs', 'Google Sheets'],
    result: '2000+ leads/month auto-generated',
    gradient: 'linear-gradient(135deg, #10b981, #f59e0b)',
  },
  {
    title: 'WhatsApp Booking Assistant',
    client: 'Healthcare Clinic',
    desc: 'Automated appointment booking via WhatsApp with reminders and confirmations.',
    tech: ['WhatsApp API', 'Node.js', 'Firebase'],
    result: '↑ 40% more bookings',
    gradient: 'linear-gradient(135deg, #22c55e, #10b981)',
  },
  {
    title: 'Discord Community Manager',
    client: 'Gaming Community (10K+)',
    desc: 'Full moderation, welcome system, role assignment, and custom commands bot.',
    tech: ['Discord.js', 'Node.js', 'MongoDB'],
    result: '↓ 90% spam reduction',
    gradient: 'linear-gradient(135deg, #6366f1, #06b6d4)',
  },
  {
    title: 'Social Media Auto-Pilot',
    client: 'Content Creator',
    desc: 'Multi-platform posting, hashtag research, analytics, and engagement automation.',
    tech: ['n8n', 'REST APIs', 'Python'],
    result: '↑ 150% engagement boost',
    gradient: 'linear-gradient(135deg, #ec4899, #f59e0b)',
  },
];

export default function Portfolio() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  return (
    <section id="portfolio" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            NPC's <span className="gradient-text">Completed Quests</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            Real projects. Real results. Every quest completed with precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="glass-card overflow-hidden group cursor-pointer scroll-reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Gradient preview */}
              <div className="h-48 relative overflow-hidden" style={{ background: project.gradient }}>
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="text-6xl font-bold" style={{ fontFamily: 'Space Grotesk', color: '#fff' }}>NPC</div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <span className="btn-primary !py-2 !px-5 text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    View Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)', color: isDark ? '#00ff88' : '#059669' }}>
                    {project.client}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
                  {project.title}
                </h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, j) => (
                    <span key={j} className="text-xs px-2 py-1 rounded-md" style={{
                      background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                      color: isDark ? '#94a3b8' : '#64748b'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-sm font-semibold" style={{ color: isDark ? '#00ff88' : '#059669' }}>
                  {project.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
