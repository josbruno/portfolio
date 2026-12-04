import { useId } from 'react';

const rows = (count, make) => Array.from({ length: count }, (_, index) => make(index));

function DarkPop({ u, seed }) {
  const cx = 130 + seed * 22;
  return (
    <>
      <defs>
        <linearGradient id={`${u}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#24124a" />
          <stop offset="1" stopColor="#06050b" />
        </linearGradient>
        <radialGradient id={`${u}glow`}>
          <stop offset="0.55" stopColor="#8f6bff" stopOpacity="0" />
          <stop offset="1" stopColor="#8f6bff" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${u}bg)`} />
      {rows(9, (i) => (
        <line key={i} x1="0" x2="320" y1={110 + i * 9} y2={110 + i * 9} stroke="#8f6bff" strokeOpacity={0.05 + i * 0.02} />
      ))}
      <circle cx={cx} cy="84" r="66" fill={`url(#${u}glow)`} />
      <circle cx={cx} cy="84" r="42" fill="#050409" stroke="#b9a2ff" strokeWidth="1.5" />
      <ellipse
        cx={cx}
        cy="84"
        rx="82"
        ry="12"
        fill="none"
        stroke="#8f6bff"
        strokeOpacity="0.7"
        transform={`rotate(${-18 + seed * 10} ${cx} 84)`}
      />
    </>
  );
}

function ElectroPop({ u, seed }) {
  const horizon = 108;
  return (
    <>
      <defs>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1030" />
          <stop offset="1" stopColor="#4b1670" />
        </linearGradient>
        <linearGradient id={`${u}sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27e3ff" />
          <stop offset="1" stopColor="#ff4fd8" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${u}sky)`} />
      <circle cx={160 + (seed - 1.5) * 30} cy={horizon - 6} r="46" fill={`url(#${u}sun)`} />
      {rows(5, (i) => (
        <rect key={i} x="60" y={horizon - 30 + i * 9} width="220" height={1.5 + i * 1.1} fill="#2a1260" />
      ))}
      <rect y={horizon} width="320" height="72" fill="#0a0620" />
      {rows(13, (i) => (
        <line key={i} x1="160" y1={horizon} x2={-120 + i * 46.7} y2="180" stroke="#27e3ff" strokeOpacity="0.45" />
      ))}
      {rows(6, (i) => (
        <line key={i} x1="0" x2="320" y1={horizon + (i + 1) * (i + 1) * 2.1} y2={horizon + (i + 1) * (i + 1) * 2.1} stroke="#27e3ff" strokeOpacity="0.45" />
      ))}
      <line x1="0" x2="320" y1={horizon} y2={horizon} stroke="#ff4fd8" strokeWidth="1.5" />
    </>
  );
}

function PopTrap({ u, seed }) {
  const cx = 96 + seed * 12;
  return (
    <>
      <defs>
        <linearGradient id={`${u}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a0f3d" />
          <stop offset="1" stopColor="#0b0610" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${u}bg)`} />
      <polygon points="200,0 320,0 320,180 140,180" fill="#ffb347" fillOpacity="0.1" />
      <line x1="176" y1="30" x2="300" y2="96" stroke="#8f6bff" strokeWidth="6" strokeOpacity="0.5" />
      <circle cx={cx} cy="92" r="54" fill="none" stroke="#ffb347" strokeWidth="2" />
      <circle cx={cx} cy="92" r="36" fill="none" stroke="#ffb347" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx={cx} cy="92" r="18" fill="#ffb347" />
      {rows(16, (i) => (
        <circle
          key={i}
          cx={176 + (i % 8) * 16}
          cy={i < 8 ? 128 : 146}
          r={i % 4 === 0 ? 5 : 3}
          fill={i % 4 === 0 ? '#8f6bff' : '#ffb347'}
          fillOpacity="0.9"
        />
      ))}
    </>
  );
}

function Bossa({ u, seed }) {
  const cx = 210 - seed * 8;
  return (
    <>
      <defs>
        <linearGradient id={`${u}bg`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#3a1d0b" />
          <stop offset="1" stopColor="#b9722a" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${u}bg)`} />
      <path d="M0 150 Q 60 120 120 150 T 240 150 T 360 150" fill="none" stroke="#ffd79a" strokeOpacity="0.4" strokeWidth="2" />
      <circle cx={cx} cy="96" r="58" fill="#1c0f06" fillOpacity="0.55" />
      {rows(6, (i) => (
        <line key={i} x1="0" x2={cx - 58} y1={70 + i * 8} y2={70 + i * 8} stroke="#ffd79a" strokeOpacity="0.6" />
      ))}
      <circle cx={cx} cy="96" r="46" fill="none" stroke="#ffd79a" strokeOpacity="0.5" />
      <circle cx={cx} cy="96" r="30" fill="#120a04" stroke="#ffb347" strokeWidth="2" />
    </>
  );
}

const arts = {
  'Dark Pop': DarkPop,
  'Electro Pop': ElectroPop,
  'Pop Trap': PopTrap,
  'Bossa Nova / Acústico': Bossa
};

export default function CoverArt({ genre, seed = 0, title }) {
  const u = useId().replace(/:/g, '');
  const Art = arts[genre] || DarkPop;
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Capa estilizada de ${title}`}>
      <Art u={u} seed={seed} />
    </svg>
  );
}
