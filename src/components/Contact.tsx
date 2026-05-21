import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, MessageCircle, Send, Mail, Phone, MapPin, Code2, Users } from 'lucide-react';

const services = [
  'Telegram Bot Development',
  'WhatsApp Bot Development',
  'Discord Bot Development',
  'ChatGPT/AI Chatbot Integration',
  'n8n Workflow Automation',
  'API Integration',
  'Web Scraping & Data Extraction',
  'CRM Automation',
  'Social Media Automation',
];

const budgets = ['Starter', 'Professional', 'Enterprise'];

export default function Contact() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '', email: '', service: '', budget: '', message: ''
  });

  return (
    <section id="contact" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            Send a <span className="gradient-text">Message</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="glass-card p-6 md:p-8 scroll-reveal" style={{ cursor: 'default' }}>
            <form action="https://formspree.io/f/placeholder" method="POST" className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Name</label>
                <input type="text" name="name" required className="glass-input" placeholder="Your name"
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Email</label>
                <input type="email" name="email" required className="glass-input" placeholder="your@email.com"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Service</label>
                <select name="service" required className="glass-input" style={{ appearance: 'none' }}
                  value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
                  <option value="" style={{ background: isDark ? '#0a0a0a' : '#fff' }}>Select a service</option>
                  {services.map(s => <option key={s} value={s} style={{ background: isDark ? '#0a0a0a' : '#fff' }}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Budget Range</label>
                <select name="budget" required className="glass-input" style={{ appearance: 'none' }}
                  value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}>
                  <option value="" style={{ background: isDark ? '#0a0a0a' : '#fff' }}>Select budget</option>
                  {budgets.map(b => <option key={b} value={b} style={{ background: isDark ? '#0a0a0a' : '#fff' }}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Message</label>
                <textarea name="message" rows={4} className="glass-input resize-none" placeholder="Tell me about your project..."
                  value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              </div>
              <button type="submit" className="btn-primary w-full justify-center text-base">
                Send Message <ArrowRight size={18} />
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="glass-card p-6 md:p-8 scroll-reveal" style={{ cursor: 'default', transitionDelay: '150ms' }}>
            <h3 className="text-xl font-bold mb-8" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
              Direct Contact
            </h3>
            <div className="space-y-6">
              <a href="https://wa.me/8801XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)' }}>
                  <MessageCircle size={22} style={{ color: isDark ? '#00ff88' : '#059669' }} />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>WhatsApp</p>
                  <p className="font-medium group-hover:underline" style={{ color: isDark ? '#fff' : '#0f172a' }}>+880 1XXX-XXXXXX</p>
                </div>
              </a>

              <a href="https://t.me/npcthebotbuilder" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: isDark ? 'rgba(6,182,212,0.1)' : 'rgba(8,145,178,0.1)' }}>
                  <Send size={22} style={{ color: '#06b6d4' }} />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Telegram</p>
                  <p className="font-medium group-hover:underline" style={{ color: isDark ? '#fff' : '#0f172a' }}>@npcthebotbuilder</p>
                </div>
              </a>

              <a href="mailto:npc@botbuilder.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: isDark ? 'rgba(244,63,94,0.1)' : 'rgba(225,29,72,0.1)' }}>
                  <Mail size={22} className="text-rose-400" />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Email</p>
                  <p className="font-medium group-hover:underline" style={{ color: isDark ? '#fff' : '#0f172a' }}>npc@botbuilder.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: isDark ? 'rgba(168,85,247,0.1)' : 'rgba(147,51,234,0.1)' }}>
                  <Phone size={22} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Phone</p>
                  <p className="font-medium" style={{ color: isDark ? '#fff' : '#0f172a' }}>+880 1XXX-XXXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: isDark ? 'rgba(59,130,246,0.1)' : 'rgba(37,99,235,0.1)' }}>
                  <MapPin size={22} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Location</p>
                  <p className="font-medium" style={{ color: isDark ? '#fff' : '#0f172a' }}>Available Worldwide 🌍</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-10 pt-8" style={{ borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
              <p className="text-sm font-medium mb-4" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Follow & Connect</p>
              <div className="flex gap-3">
                {[
                  { icon: Users, href: '#', label: 'Facebook' },
                  { icon: Send, href: 'https://t.me/npcthebotbuilder', label: 'Telegram' },
                  { icon: MessageCircle, href: 'https://wa.me/8801XXXXXXXXX', label: 'WhatsApp' },
                  { icon: Code2, href: '#', label: 'GitHub' },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                      }}
                      aria-label={social.label}
                    >
                      <Icon size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
