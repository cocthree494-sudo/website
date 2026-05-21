import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, Bot } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`glass-nav fixed top-0 left-0 w-full z-[100] ${scrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" onClick={() => handleNavClick('#home')} className="flex items-center gap-2 group" aria-label="NPC THE BOT BUILDER Home">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00ff88, #06b6d4)' }}>
                <Bot size={20} className="text-black" />
              </div>
              <span className="font-bold text-lg tracking-tight" style={{ fontFamily: 'Space Grotesk' }}>
                <span className="gradient-text">NPC</span>
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-[#00ff88]'
                      : isDark ? 'text-[#94a3b8] hover:text-white' : 'text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'
                }`}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun size={18} className="text-[#94a3b8]" /> : <Moon size={18} className="text-[#64748b]" />}
              </button>

              <a
                href="#booking"
                onClick={(e) => { e.preventDefault(); handleNavClick('#booking'); }}
                className="btn-primary hidden md:inline-flex !py-2 !px-5 text-sm"
              >
                Book a Call
              </a>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X size={22} className={isDark ? 'text-white' : 'text-[#0f172a]'} />
                ) : (
                  <Menu size={22} className={isDark ? 'text-white' : 'text-[#0f172a]'} />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mobile-menu fixed inset-0 z-[99] flex flex-col items-center justify-center gap-6 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{
          background: isDark ? 'rgba(5,5,5,0.95)' : 'rgba(248,250,252,0.95)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className="text-2xl font-semibold transition-all duration-300"
            style={{
              fontFamily: 'Space Grotesk',
              color: activeSection === link.href.replace('#', '')
                ? '#00ff88'
                : isDark ? '#ffffff' : '#0f172a',
              transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms',
              transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: mobileOpen ? 1 : 0,
            }}
          >
            {link.label}
          </button>
        ))}
        <a
          href="#booking"
          onClick={(e) => { e.preventDefault(); handleNavClick('#booking'); }}
          className="btn-primary mt-4"
          style={{
            transitionDelay: mobileOpen ? '300ms' : '0ms',
            transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
            opacity: mobileOpen ? 1 : 0,
          }}
        >
          Book a Call
        </a>
      </div>
    </>
  );
}
