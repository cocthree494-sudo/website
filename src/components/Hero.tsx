import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, Eye, Star, CheckCircle, Zap, Activity } from 'lucide-react';

const typingTexts = [
  'I build Telegram Bots...',
  'I build WhatsApp Bots...',
  'I build AI Chatbots...',
  'I automate with n8n...',
  'I integrate APIs...',
  'I automate your business...',
];

export default function Hero() {
  const { isDark } = useTheme();
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingTexts[textIndex];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % typingTexts.length);
      return;
    }

    const timer = setTimeout(() => {
      setTypedText(current.substring(0, isDeleting ? charIndex - 1 : charIndex + 1));
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="scroll-reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 glass-card !transform-none" style={{ cursor: 'default' }}>
              <div className="pulse-dot" />
              <span className="text-sm font-medium" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                🤖 Available for Projects
              </span>
            </div>

            {/* Typing text */}
            <div className="mb-4 h-8">
              <span className="text-base md:text-lg font-medium" style={{ fontFamily: 'JetBrains Mono', color: '#00ff88' }}>
                {typedText}
              </span>
              <span className="typing-cursor" />
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6" style={{ fontFamily: 'Space Grotesk' }}>
              <span style={{ color: isDark ? '#ffffff' : '#0f172a' }}>I Don't Play<br />The Game.</span>
              <br />
              <span className="gradient-text">I Automate It.</span>
            </h1>

            {/* Sub text */}
            <p className="text-base md:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              I'm NPC — the None Playable Character behind your automation. While you focus on your game,
              I build the bots, workflows, and AI systems that run your business on autopilot.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button onClick={() => handleClick('#booking')} className="btn-primary text-base">
                Book a Free Call <ArrowRight size={18} />
              </button>
              <button onClick={() => handleClick('#portfolio')} className="btn-secondary text-base">
                <Eye size={18} /> View My Work
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[0,1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `linear-gradient(135deg, hsl(${150 + i * 20}, 80%, 40%), hsl(${170 + i * 20}, 80%, 40%))`,
                      borderColor: isDark ? '#050505' : '#f8fafc',
                      color: '#fff'
                    }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 ml-2">
                <Star size={14} fill="#00ff88" stroke="#00ff88" />
                <span className="text-sm font-medium" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  Trusted by 80+ clients worldwide
                </span>
              </div>
            </div>
          </div>

          {/* Right - Terminal + floating cards */}
          <div className="relative hidden lg:block scroll-reveal" style={{ transitionDelay: '200ms' }}>
            {/* Terminal */}
            <div className="glass-card !transform-none p-0 overflow-hidden" style={{ cursor: 'default' }}>
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs ml-2" style={{ color: '#64748b', fontFamily: 'JetBrains Mono' }}>npc_bot_builder.py</span>
              </div>
              <div className="p-5 text-sm leading-7" style={{ fontFamily: 'JetBrains Mono', color: isDark ? '#94a3b8' : '#64748b' }}>
                <div><span style={{ color: '#c084fc' }}>class</span> <span style={{ color: '#00ff88' }}>NPCBotBuilder</span>:</div>
                <div className="ml-4"><span style={{ color: '#c084fc' }}>def</span> <span style={{ color: '#60a5fa' }}>__init__</span>(self):</div>
                <div className="ml-8">self.name = <span style={{ color: '#fbbf24' }}>"NPC"</span></div>
                <div className="ml-8">self.role = <span style={{ color: '#fbbf24' }}>"Bot Builder"</span></div>
                <div className="ml-8">self.skills = [</div>
                <div className="ml-12"><span style={{ color: '#fbbf24' }}>"Telegram"</span>, <span style={{ color: '#fbbf24' }}>"WhatsApp"</span>,</div>
                <div className="ml-12"><span style={{ color: '#fbbf24' }}>"AI/GPT"</span>, <span style={{ color: '#fbbf24' }}>"n8n"</span></div>
                <div className="ml-8">]</div>
                <div className="ml-8">self.status = <span style={{ color: '#fbbf24' }}>"Ready to automate"</span></div>
                <div className="mt-2 ml-4"><span style={{ color: '#c084fc' }}>def</span> <span style={{ color: '#60a5fa' }}>build</span>(self, quest):</div>
                <div className="ml-8"><span style={{ color: '#c084fc' }}>return</span> <span style={{ color: '#fbbf24' }}>"Quest Complete ✅"</span></div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 glass-card !transform-none px-4 py-3 flex items-center gap-2" style={{ cursor: 'default', animation: 'blobFloat1 8s ease-in-out infinite' }}>
              <CheckCircle size={16} className="text-green-400" />
              <span className="text-sm font-medium" style={{ color: isDark ? '#fff' : '#0f172a' }}>Bot Active ✅</span>
            </div>

            <div className="absolute -bottom-4 -left-4 glass-card !transform-none px-4 py-3 flex items-center gap-2" style={{ cursor: 'default', animation: 'blobFloat2 10s ease-in-out infinite' }}>
              <Zap size={16} className="text-yellow-400" />
              <span className="text-sm font-medium" style={{ color: isDark ? '#fff' : '#0f172a' }}>Tasks Automated: <span className="gradient-text font-bold">1,247</span></span>
            </div>

            <div className="absolute top-1/2 -right-8 glass-card !transform-none px-4 py-3 flex items-center gap-2" style={{ cursor: 'default', animation: 'blobFloat3 12s ease-in-out infinite' }}>
              <Activity size={16} className="text-cyan-400" />
              <span className="text-sm font-medium" style={{ color: isDark ? '#fff' : '#0f172a' }}>+99% Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
