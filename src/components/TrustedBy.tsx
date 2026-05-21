import { useTheme } from '../context/ThemeContext';

const logos = ['TechFlow', 'AutoScale', 'DataBridge', 'CloudSync', 'NeuraLink AI', 'BotForge', 'FlowBase', 'SyncWave'];

export default function TrustedBy() {
  const { isDark } = useTheme();
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium tracking-widest uppercase mb-10" style={{ color: isDark ? '#64748b' : '#94a3b8', fontFamily: 'Space Grotesk' }}>
          Trusted by innovators worldwide
        </p>
        <div className="relative overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
          <div className="logo-scroll">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-8 px-6 py-3 rounded-xl transition-opacity duration-300 opacity-40 hover:opacity-100 cursor-default"
                style={{
                  fontFamily: 'Space Grotesk',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  color: isDark ? '#64748b' : '#94a3b8',
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Glass dividers */}
      <div className="absolute top-0 left-0 w-full h-px" style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} />
      <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} />
    </section>
  );
}
