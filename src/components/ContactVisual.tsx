import { motion } from 'framer-motion';

/**
 * Minimal illuminated connection-nodes artwork exclusive to the Contact page.
 */
export function ContactVisual() {
  const points = [
    { x: 40, y: 120 },
    { x: 140, y: 50 },
    { x: 240, y: 105 },
    { x: 320, y: 40 },
    { x: 185, y: 155 },
  ];

  return (
    <div
      className="relative w-full aspect-[16/7] border border-[#1E1E1E] bg-[#080808] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 65% 45%, rgba(255,255,255,0.08), transparent 72%)',
        }}
      />
      <svg viewBox="0 0 360 180" className="w-full h-full" fill="none">
        <path
          d="M40 120 L140 50 L240 105 L320 40 M140 50 L185 155 L240 105"
          stroke="#2E2E2E"
          strokeWidth="0.9"
        />
        {points.map((pt, i) => (
          <g key={i}>
            <motion.circle
              cx={pt.x}
              cy={pt.y}
              r="10"
              stroke="#FFFFFF"
              strokeOpacity="0.2"
              strokeWidth="0.75"
              animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.25, 0.65, 0.25] }}
              transition={{ duration: 3.4, repeat: Infinity, delay: i * 0.55 }}
              style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
            />
            <circle cx={pt.x} cy={pt.y} r="2.6" fill="#FFFFFF" />
          </g>
        ))}
      </svg>
    </div>
  );
}
