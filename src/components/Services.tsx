import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Send, MessageCircle, Gamepad2, BrainCircuit, Workflow, Plug, Globe, Users, Share2, ArrowUpRight } from 'lucide-react';

const services = [
  { icon: Send, title: 'Telegram Bot Development', desc: 'Custom Telegram bots for orders, support, notifications, and group management.' },
  { icon: MessageCircle, title: 'WhatsApp Bot Development', desc: 'Automated WhatsApp flows for customer support, orders, and engagement.' },
  { icon: Gamepad2, title: 'Discord Bot Development', desc: 'Moderation bots, welcome systems, role managers, and custom commands.' },
  { icon: BrainCircuit, title: 'ChatGPT/AI Chatbot Integration', desc: 'AI-powered chatbots that understand, respond, and learn from conversations.' },
  { icon: Workflow, title: 'n8n Workflow Automation', desc: 'Visual workflow automation connecting 400+ apps without writing code.' },
  { icon: Plug, title: 'API Integration', desc: 'Connect any platforms, sync data, and build custom integrations.' },
  { icon: Globe, title: 'Web Scraping & Data Extraction', desc: 'Extract, clean, and deliver data from any website automatically.' },
  { icon: Users, title: 'CRM Automation', desc: 'Automate lead tracking, follow-ups, and customer management pipelines.' },
  { icon: Share2, title: 'Social Media Automation', desc: 'Auto-posting, engagement bots, analytics, and growth automation.' },
];

export default function Services() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  return (
    <section id="services" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            What This <span className="gradient-text">NPC</span> Can Build For You
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            From bots to full automation systems — every quest has a solution.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="glass-card p-6 md:p-8 group cursor-default scroll-reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)' }}>
                  <Icon size={24} style={{ color: isDark ? '#00ff88' : '#059669' }} />
                </div>
                <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  {service.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all duration-300" style={{ color: isDark ? '#00ff88' : '#059669' }}>
                  Learn more <ArrowUpRight size={14} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
