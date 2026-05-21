import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { MessageCircle, Send, ArrowUp } from 'lucide-react';

export default function FloatingElements() {
  const { isDark } = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(height > 0 ? (winScroll / height) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Scroll progress bar */}
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Floating buttons */}
      <div className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3">
        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
            showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
          style={{
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
          }}
          aria-label="Back to top"
        >
          <ArrowUp size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
        </button>

        {/* Telegram */}
        <a
          href="https://t.me/npcthebotbuilder"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full flex items-center justify-center float-breathe group relative"
          style={{
            background: 'rgba(6,182,212,0.15)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(6,182,212,0.3)',
          }}
          aria-label="Chat on Telegram"
        >
          <Send size={20} className="text-cyan-400" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{
              background: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)',
              color: isDark ? '#e2e8f0' : '#334155',
              backdropFilter: 'blur(10px)',
            }}>
            Chat on Telegram
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/8801XXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full flex items-center justify-center float-breathe group relative"
          style={{
            background: 'linear-gradient(135deg, #00ff88, #10b981)',
            boxShadow: '0 0 20px rgba(0,255,136,0.4)',
          }}
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={24} className="text-black" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{
              background: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)',
              color: isDark ? '#e2e8f0' : '#334155',
              backdropFilter: 'blur(10px)',
            }}>
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
