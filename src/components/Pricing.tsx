import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Check, ArrowRight, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$000',
    period: '/project',
    popular: false,
    features: [
      'Single bot or automation',
      'Basic features',
      '1 platform integration',
      '3-day delivery',
      '7 days free support',
      '1 revision round',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '$000',
    period: '/project',
    popular: true,
    features: [
      'Advanced bot/automation',
      'AI/ChatGPT integration',
      'Multi-platform support',
      '5-day delivery',
      '30 days free support',
      '3 revision rounds',
      'Analytics dashboard',
      'Documentation',
    ],
    cta: 'Book a Call',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'Quote',
    popular: false,
    features: [
      'Full automation system',
      'Multiple bots & workflows',
      'Custom AI training',
      'Priority development',
      '90 days support',
      'Unlimited revisions',
      'Dedicated communication',
      'White-label option',
    ],
    cta: 'Contact Me',
  },
];

export default function Pricing() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            Choose Your <span className="gradient-text">Power-Up</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            Flexible plans designed for every level of automation needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`glass-card p-8 md:p-10 relative scroll-reveal ${plan.popular ? 'md:-mt-4 md:mb-[-16px]' : ''}`}
              style={{
                transitionDelay: `${i * 150}ms`,
                cursor: 'default',
                borderColor: plan.popular ? (isDark ? 'rgba(0,255,136,0.3)' : 'rgba(5,150,105,0.3)') : undefined,
                boxShadow: plan.popular ? `0 0 40px ${isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)'}` : undefined,
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                  style={{ background: 'linear-gradient(135deg, #00ff88, #10b981)', color: '#050505' }}>
                  <Star size={12} /> Most Popular
                </div>
              )}

              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold gradient-text" style={{ fontFamily: 'Space Grotesk' }}>{plan.price}</span>
                <span className="text-sm ml-1" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                    <Check size={16} className="mt-0.5 flex-shrink-0" style={{ color: isDark ? '#00ff88' : '#059669' }} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleClick(plan.popular ? '#booking' : '#contact')}
                className={plan.popular ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}
              >
                {plan.cta} <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
