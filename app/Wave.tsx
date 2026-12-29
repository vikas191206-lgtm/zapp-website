const path = "M0 150 C360 50 360 250 720 150 C1080 50 1080 250 1440 150 C1800 50 1800 250 2160 150 C2520 50 2520 250 2880 150";

export default function Wave() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-64 h-96 overflow-hidden opacity-25">
      <style>{`
        @keyframes wave { to { transform: translateX(-50%); } }
        .wave { width: 200%; height: 100%; position: absolute; left: 0; animation: wave 14s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .wave { animation: none; } }
      `}</style>
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} className="wave" viewBox="0 0 2880 300" preserveAspectRatio="none" fill="none"
          style={{ top: i * 18, animationDuration: `${14 + i * 5}s` }}>
          <path d={path} stroke={i % 2 ? "#00D9FF" : "#2563EB"} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}

