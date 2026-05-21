import { useTheme } from '../context/ThemeContext';
import { useCountUp } from '../hooks/useScrollReveal';
import { Bot, Users, Globe, Clock } from 'lucide-react';

const stats = [
  { icon: Bot, value: 150, label: 'Bots Built' },
  { icon: Users, value: 80, label: 'Happy Clients' },
  { icon: Globe, value: 15, label: 'Countries Served' },
  { icon: Clock, value: 2, label: 'Years Experience' },
];

function StatCard({ icon: Icon, value, label, isDark, delay }: { icon: any; value: number; label: string; isDark: boolean; delay: number }) {
  const ref = useCountUp(value);
  return (
    <div className="glass-card p-8 text-center scroll-reveal" style={{ transitionDelay: `${delay}ms`, cursor: 'default' }}>
      <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
        style={{ background: isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)' }}>
        <Icon size={28} style={{ color: isDark ? '#00ff88' : '#059669' }} />
      </div>
      <span ref={ref} className="counter-number gradient-text">0+</span>
      <p className="mt-2 text-sm font-medium" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>{label}</p>
    </div>
  );
}

export default function Stats() {
  const { isDark } = useTheme();

  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} isDark={isDark} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
