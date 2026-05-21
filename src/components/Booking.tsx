import { useState, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronLeft, ChevronRight, CheckCircle, ArrowRight, Send, MessageCircle } from 'lucide-react';

const timeSlots = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'];

export default function Booking() {
  const { isDark } = useTheme();
  const ref = useScrollReveal();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const today = new Date();

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  }, [currentMonth]);

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

  const isPast = (day: number) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return d < t;
  };

  const isWeekend = (day: number) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).getDay();
    return d === 0 || d === 6;
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="booking" className="relative py-24 md:py-32" ref={ref}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 md:p-16 scroll-reveal" style={{ cursor: 'default' }}>
            <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00ff88, #10b981)' }}>
              <CheckCircle size={40} className="text-black" />
            </div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
              Booking <span className="gradient-text">Confirmed!</span>
            </h2>
            <p className="text-lg" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              Check your email for confirmation details. Looking forward to our quest together!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-4" style={{ color: isDark ? '#fff' : '#0f172a' }}>
            Book a Free <span className="gradient-text">Strategy Call</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            Select a date and time below to discuss your automation needs — no obligations, no pressure.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 scroll-reveal">
          {/* Calendar + Time */}
          <div className="glass-card p-6 md:p-8" style={{ cursor: 'default' }}>
            {/* Month nav */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                aria-label="Previous month">
                <ChevronLeft size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
              </button>
              <h3 className="text-lg font-semibold" style={{ fontFamily: 'Space Grotesk', color: isDark ? '#fff' : '#0f172a' }}>
                {monthName}
              </h3>
              <button onClick={nextMonth} className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                aria-label="Next month">
                <ChevronRight size={18} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-xs font-medium py-2" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1 mb-6">
              {calendarDays.map((day, i) => (
                <div key={i} className="aspect-square flex items-center justify-center">
                  {day !== null && (
                    <button
                      onClick={() => { if (!isPast(day) && !isWeekend(day)) { setSelectedDate(day); setSelectedTime(null); } }}
                      disabled={isPast(day) || isWeekend(day)}
                      className={`calendar-day w-full h-full rounded-lg flex items-center justify-center text-sm font-medium ${
                        isPast(day) || isWeekend(day) ? 'disabled' : ''
                      } ${selectedDate === day ? 'selected' : ''}`}
                      style={{
                        color: selectedDate === day
                          ? '#050505'
                          : isDark ? '#e2e8f0' : '#334155',
                      }}
                    >
                      {day}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Time slots */}
            {selectedDate && (
              <div>
                <h4 className="text-sm font-medium mb-3" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                  Available times for {monthName.split(' ')[0]} {selectedDate}:
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`time-slot py-2.5 px-3 rounded-lg text-sm font-medium transition-all text-center ${
                        selectedTime === time ? 'selected' : ''
                      }`}
                      style={{
                        background: selectedTime === time ? undefined : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                        border: `1px solid ${selectedTime === time ? 'transparent' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                        color: selectedTime === time ? '#050505' : (isDark ? '#e2e8f0' : '#334155'),
                      }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="glass-card p-6 md:p-8" style={{ cursor: 'default' }}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Your Name</label>
                <input
                  type="text"
                  required
                  className="glass-input"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Email</label>
                <input
                  type="email"
                  required
                  className="glass-input"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  className="glass-input"
                  placeholder="+880 1XXX-XXXXXX"
                  value={formData.whatsapp}
                  onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Briefly describe your quest</label>
                <textarea
                  rows={4}
                  className="glass-input resize-none"
                  placeholder="Tell me what you want to automate..."
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>

              {selectedDate && selectedTime && (
                <div className="p-3 rounded-lg text-sm" style={{
                  background: isDark ? 'rgba(0,255,136,0.1)' : 'rgba(5,150,105,0.1)',
                  color: isDark ? '#00ff88' : '#059669'
                }}>
                  📅 {monthName.split(' ')[0]} {selectedDate}, {currentMonth.getFullYear()} at {selectedTime}
                </div>
              )}

              <button type="submit" className="btn-primary w-full justify-center text-base">
                Confirm Booking <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Direct contact */}
        <div className="flex flex-wrap justify-center gap-4 mt-10 scroll-reveal">
          <span className="text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Or reach out directly:</span>
          <a href="https://wa.me/8801XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4 text-sm">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a href="https://t.me/npcthebotbuilder" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4 text-sm">
            <Send size={16} /> Telegram
          </a>
        </div>
      </div>
    </section>
  );
}
