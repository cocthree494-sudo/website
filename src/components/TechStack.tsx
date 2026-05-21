import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const tools = [
  'Python', 'Node.js', 'JavaScript', 'TypeScript',
  'Telegram API', 'WhatsApp API', 'Discord.js',
  'n8n', 'Make (Integromat)',
  'OpenAI / ChatGPT API', 'LangChain',
  'MongoDB', 'PostgreSQL', 'Firebase',
  'REST APIs', 'GraphQL', 'Webhooks',
  'Docker', 'Linux', 'Git',
  'Puppeteer', 'Selenium',
];

export default function TechStack() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            NPC's <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            The tools and technologies powering every automation.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto scroll-reveal">
          {tools.map((tool, i) => (
            <span
              key={i}
              className="glass-card !rounded-full px-5 py-2.5 text-sm font-medium cursor-default"
              style={{
                transitionDelay: `${i * 30}ms`,
                color: isDark ? '#e2e8f0' : '#334155',
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
