import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Bot, Send, MessageCircle, Mail, Code2, Users } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
];

const serviceLinks = [
  'Telegram Bot',
  'WhatsApp Bot',
  'AI Chatbot',
  'n8n Automation',
];

export default function Footer() {
  const { isDark } = useTheme();
  const [easterEgg, setEasterEgg] = useState(0);
  const [showEgg, setShowEgg] = useState(false);

  const handleEasterEgg = () => {
    const next = easterEgg + 1;
    setEasterEgg(next);
    if (next >= 5) {
      setShowEgg(true);
      setTimeout(() => { setShowEgg(false); setEasterEgg(0); }, 3000);
    }
  };

  return (
    <footer className="relative pt-20 pb-8" style={{
      background: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.02)',
      backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00ff88, #06b6d4)' }}>
                <Bot size={20} className="text-black" />
              </div>
              <span className="font-bold text-lg gradient-text" style={{ fontFamily: 'Space Grotesk' }}>NPC</span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
              I Don't Play The Game. I Automate It. Building bots, AI systems, and automation workflows.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Users, href: '#' },
                { icon: Send, href: 'https://t.me/npcthebotbuilder' },
                { icon: MessageCircle, href: 'https://wa.me/8801XXXXXXXXX' },
                { icon: Code2, href: '#' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                    }}>
                    <Icon size={16} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm transition-colors duration-200"
                    style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = isDark ? '#00ff88' : '#059669'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = isDark ? '#64748b' : '#94a3b8'}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map(s => (
                <li key={s}>
                  <a href="#services" className="text-sm transition-colors duration-200"
                    style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = isDark ? '#00ff88' : '#059669'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = isDark ? '#64748b' : '#94a3b8'}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                <Mail size={14} /> npc@botbuilder.com
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                <MessageCircle size={14} /> +880 1XXX-XXXXXX
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                <Send size={14} /> @npcthebotbuilder
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}` }}>
          <p className="text-sm" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
            © 2024{' '}
            <button onClick={handleEasterEgg} className="font-medium transition-colors" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
              NPC
            </button>
            {' '}THE BOT BUILDER. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
            Built with 🤖 by NPC
          </p>
        </div>

        {/* Easter egg */}
        {showEgg && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] glass-card px-6 py-3 animate-bounce"
            style={{ background: isDark ? 'rgba(0,255,136,0.15)' : 'rgba(5,150,105,0.15)' }}>
            <span className="text-sm font-medium" style={{ color: isDark ? '#00ff88' : '#059669' }}>
              🎮 Achievement Unlocked: You found the Easter Egg! NPC approves. 🏆
            </span>
          </div>
        )}
      </div>
    </footer>
  );
}
