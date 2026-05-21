export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-text">NPC</div>
      <div className="preloader-bar">
        <div className="preloader-bar-fill" />
      </div>
      <p className="mt-4 text-sm tracking-[0.3em] uppercase" style={{ color: '#94a3b8', fontFamily: 'Space Grotesk' }}>
        Initializing Bot Builder...
      </p>
    </div>
  );
}
