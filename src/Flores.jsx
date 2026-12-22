// Ilustraciones florales de línea dorada (SVG propios, generados por código)

const LINEA = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round' };

// Generador pseudoaleatorio con semilla: el dibujo sale siempre igual
function azar(semilla) {
  let s = semilla;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const hoja = (L, W) =>
  `M0 0C${W} ${-L * 0.25} ${W * 0.9} ${-L * 0.75} 0 ${-L}C${-W * 0.9} ${-L * 0.75} ${-W} ${-L * 0.25} 0 0Z` +
  `M0 ${-L * 0.08}L0 ${-L * 0.86}` +
  `M0 ${-L * 0.35}L${W * 0.45} ${-L * 0.52}M0 ${-L * 0.55}L${-W * 0.45} ${-L * 0.72}`;

const petalo = (l, w) => `M0 0C${w} ${-l * 0.3} ${w * 1.1} ${-l * 0.82} 0 ${-l}C${-w * 1.1} ${-l * 0.82} ${-w} ${-l * 0.3} 0 0Z`;

function Magnolia({ x, y, rot, s }) {
  const p = [
    [-62, 20, 8],
    [-32, 29, 9.5],
    [0, 33, 10],
    [32, 29, 9.5],
    [62, 20, 8],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {p.map(([a, l, w]) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={petalo(l, w)} />
          <path d={`M0 ${-l * 0.15}Q${w * 0.25} ${-l * 0.5} 0 ${-l * 0.8}`} strokeWidth=".6" />
        </g>
      ))}
      <path d="M-7 1Q0 -8 7 1M-4 4Q0 0 4 4" />
      {[-14, -5, 5, 14].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -4L0 -12" strokeWidth=".6" />
          <circle cx="0" cy="-13" r=".9" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  );
}

const angulo = (dx, dy) => (Math.atan2(dx, -dy) * 180) / Math.PI;

function Tallo({ x0, x1, y1, cx, f, flor = true }) {
  const P = (t) => [
    (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + cx) + t * t * x1,
    2 * (1 - t) * t * (y1 * 0.5) + t * t * y1 - 4 * (1 - t) * (1 - t),
  ];
  const D = (t) => [2 * (1 - t) * cx + 2 * t * (x1 - x0 - cx), 2 * (1 - t) * (y1 * 0.5) + 2 * t * (y1 * 0.5)];
  const [ex, ey] = P(1);
  const [dx, dy] = D(1);
  const hojas = [0.12, 0.26, 0.4, 0.54, 0.68, 0.82].map((t, i) => {
    const [hx, hy] = P(t);
    const [tx, ty] = D(t);
    const lado = i % 2 ? 1 : -1;
    return { hx, hy, rot: angulo(tx, ty) + lado * 48, L: (19 + 9 * (1 - t)) * f, W: 7.5 * f };
  });
  return (
    <g>
      <path d={`M${x0} -4Q${x0 + cx} ${y1 * 0.5} ${ex} ${ey}`} />
      {hojas.map((h, i) => (
        <path key={i} d={hoja(h.L, h.W)} transform={`translate(${h.hx} ${h.hy}) rotate(${h.rot})`} />
      ))}
      {flor ? (
        <Magnolia x={ex} y={ey} rot={angulo(dx, dy)} s={1.02 * f} />
      ) : (
        <path d={hoja(16 * f, 6 * f)} transform={`translate(${ex} ${ey}) rotate(${angulo(dx, dy)})`} />
      )}
    </g>
  );
}

const TALLOS = [
  { x0: 18, x1: 6, y1: 92, cx: -12, f: 1 },
  { x0: 58, x1: 84, y1: 66, cx: 22, f: 0.8 },
  { x0: 96, x1: 70, y1: 40, cx: -10, f: 0.7, flor: false },
  { x0: 122, x1: 120, y1: 118, cx: -16, f: 1.08 },
  { x0: 176, x1: 200, y1: 58, cx: 12, f: 0.7 },
  { x0: 206, x1: 228, y1: 38, cx: 6, f: 0.7, flor: false },
  { x0: 232, x1: 256, y1: 104, cx: 26, f: 1 },
  { x0: 290, x1: 279, y1: 72, cx: -10, f: 0.85 },
  { x0: 322, x1: 312, y1: 46, cx: 6, f: 0.7, flor: false },
  { x0: 346, x1: 362, y1: 114, cx: 16, f: 1.05 },
  { x0: 392, x1: 398, y1: 58, cx: 4, f: 0.7 },
];

const PUNTOS = (() => {
  const r = azar(7);
  return Array.from({ length: 34 }, () => ({ x: r() * 400, y: 18 + r() * 125, r: 0.6 + r() * 1.1 }));
})();

// Guirnalda que cuelga del borde superior (abajo se usa espejada)
export function Guirnalda({ className = '', abajo = false }) {
  return (
    <svg
      viewBox="0 0 400 150"
      className={`guirnalda ${abajo ? 'abajo' : ''} ${className}`}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <g {...LINEA}>
        {TALLOS.map((t, i) => (
          <Tallo key={i} {...t} />
        ))}
      </g>
      {PUNTOS.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="currentColor" opacity=".7" />
      ))}
    </svg>
  );
}

// Ramita horizontal de hojas (para acompañar la fecha o los títulos)
export function Ramita({ className = '', espejo = false }) {
  const hojas = [10, 22, 34, 46, 58].flatMap((x, i) => [
    { x, rot: 58, L: 9 - i * 0.6 },
    { x: x + 5, rot: 122, L: 9 - i * 0.6 },
  ]);
  return (
    <svg viewBox="0 0 76 24" className={`ramita ${className}`} aria-hidden="true" style={espejo ? { transform: 'scaleX(-1)' } : undefined}>
      <g {...LINEA} strokeWidth=".9">
        <path d="M2 12Q38 10 74 12" />
        {hojas.map((h, i) => (
          <path key={i} d={hoja(h.L, h.L * 0.36)} transform={`translate(${h.x} ${12 - (h.x - 38) * (h.x - 38) * 0.0007}) rotate(${h.rot})`} />
        ))}
      </g>
    </svg>
  );
}

// Laurel debajo de los íconos de cada tarjeta
export function Laurel({ className = '' }) {
  return (
    <div className={`laurel ${className}`} aria-hidden="true">
      <Ramita espejo />
      <svg viewBox="0 0 12 12" className="laurel-flor">
        <circle cx="6" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth=".9" />
      </svg>
      <Ramita />
    </div>
  );
}

// Borde de papel irregular entre bloques
const BORDE = (() => {
  const r = azar(19);
  const pts = [];
  for (let x = 0; x <= 400; x += 6) pts.push(`${x},${(7 + r() * 7 + Math.sin(x / 23) * 2.5).toFixed(1)}`);
  return `M0,22L${pts.join('L')}L400,22Z`;
})();

export function Borde({ className = '' }) {
  return (
    <svg viewBox="0 0 400 22" preserveAspectRatio="none" className={`borde ${className}`} aria-hidden="true">
      <path d={BORDE} fill="currentColor" />
    </svg>
  );
}
