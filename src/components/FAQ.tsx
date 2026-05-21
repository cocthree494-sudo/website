import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Plus } from 'lucide-react';

const faqs = [
  { q: 'How long does it take to build a bot?', a: "Depending on complexity, most bots are delivered within 3-7 days. Complex automation systems may take 2-3 weeks. I'll give you a clear timeline before starting." },
  { q: "What's the payment process?", a: 'I typically work with 50% upfront and 50% on completion. For enterprise projects, we can discuss milestone-based payments. I accept bank transfer, bKash, PayPal, and crypto.' },
  { q: 'Do you provide support after delivery?', a: 'Absolutely! Every project includes free support (7-90 days depending on your plan). After that, I offer affordable maintenance packages.' },
  { q: 'Can you customize an existing bot or automation?', a: 'Yes! I can audit, fix, improve, or completely rebuild your existing bots and automation workflows.' },
  { q: "What if I'm not satisfied with the result?", a: "Your satisfaction is my priority. I offer revision rounds in every plan and work closely with you until you're 100% happy." },
  { q: 'Do you work with international clients?', a: 'Yes! I serve clients globally and communicate fluently in English, Bangla, Hindi, and Urdu. Time zones are never an issue.' },
  { q: 'What platforms and technologies do you use?', a: 'I work with Python, Node.js, Telegram API, WhatsApp Business API, Discord.js, n8n, OpenAI API, and many more. I choose the best tech for your specific needs.' },
];

export default function FAQ() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            Frequently Asked <span className="gradient-text">Quests</span>
          </h2>
        </div>

        <div className="glass-card p-2 md:p-4 scroll-reveal" style={{ cursor: 'default' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` : 'none' }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 px-4 md:px-6 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="font-medium text-sm md:text-base" style={{ color: isDark ? '#fff' : '#0f172a' }}>
                  {faq.q}
                </span>
                <Plus
                  size={18}
                  className={`faq-icon flex-shrink-0 ${openIndex === i ? 'open' : ''}`}
                  style={{ color: isDark ? '#00ff88' : '#059669' }}
                />
              </button>
              <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                <p className="px-4 md:px-6 pb-5 text-sm leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
