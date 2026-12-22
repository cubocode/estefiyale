// Ilustraciones de línea fina (SVG propios)
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Iglesia = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <path d="M32 4v10M28 8h8" />
    <path d="M24 26l8-12 8 12" />
    <path d="M24 26v32h16V26" />
    <path d="M12 58V36l12-8M52 58V36l-12-8" />
    <path d="M29 58v-9a3 3 0 016 0v9" />
    <circle cx="32" cy="32" r="3" />
    <path d="M16 44h4v6h-4zM44 44h4v6h-4zM6 58h52" />
  </svg>
);

export const Copas = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <path d="M14 10h14l-1 12a6 6 0 01-12 0z" transform="rotate(-12 21 20)" />
    <path d="M36 10h14l-1 12a6 6 0 01-12 0z" transform="rotate(12 43 20)" />
    <path d="M23 29l-4 20M41 29l4 20M13 50h12M39 50h12" />
    <path d="M32 6v4M27 8l2 3M37 8l-2 3" />
  </svg>
);

export const Plato = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <circle cx="32" cy="34" r="16" />
    <circle cx="32" cy="34" r="11" />
    <path d="M8 18v10a3 3 0 003 3v21M8 18v8M11 18v8M14 18v8a3 3 0 01-3 3" />
    <path d="M56 18c-4 2-5 8-5 14h5v20" />
  </svg>
);

export const Musica = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <path d="M24 46V14l26-6v32" />
    <path d="M24 22l26-6" />
    <ellipse cx="18" cy="46" rx="6" ry="4.5" />
    <ellipse cx="44" cy="40" rx="6" ry="4.5" />
    <path d="M8 30c2-2 4-2 6 0M52 52c2-2 4-2 6 0" />
  </svg>
);

export const Luna = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <path d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10z" />
    <path d="M14 14l1.5 3 3 1.5-3 1.5L14 23l-1.5-3-3-1.5 3-1.5zM50 22l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
  </svg>
);

export const Anillos = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <circle cx="25" cy="38" r="14" />
    <circle cx="39" cy="38" r="14" />
    <path d="M21 18l4-6 4 6-4 4z" />
  </svg>
);

export const Corazon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 5 6.3 5c2 0 3.4 1.1 4.2 2.4h1C12.3 6.1 13.7 5 15.7 5 19 5 21.1 8.3 19.6 11.7 17.5 16.4 12 21 12 21z" />
  </svg>
);

export const Ramita = (p) => (
  <svg viewBox="0 0 220 60" {...S} strokeWidth="1" {...p}>
    <path d="M10 30c50-4 150-4 200 0" />
    {[30, 55, 80, 105, 130, 155, 180].map((x, i) => (
      <g key={x}>
        <path d={`M${x} 29c6-12 16-14 22-14-4 8-12 13-22 14z`} />
        <path d={`M${x + 8} 31c6 10 15 12 21 11-4-7-11-11-21-11z`} opacity={i % 2 ? 1 : 0.7} />
      </g>
    ))}
  </svg>
);

export const Rama = (p) => (
  <svg viewBox="0 0 120 200" {...S} strokeWidth="1" {...p}>
    <path d="M100 195C80 150 60 90 30 10" />
    {[
      [92, 170, -1], [86, 150, 1], [78, 128, -1], [70, 106, 1], [61, 84, -1], [52, 62, 1], [43, 40, -1], [35, 20, 1],
    ].map(([x, y, d], i) => (
      <path key={i} d={`M${x} ${y}c${d * 18} -4 ${d * 28} -14 ${d * 30} -24 c${-d * 12} 2 ${-d * 24} 10 ${-d * 30} 24z`} />
    ))}
  </svg>
);

export const Vestido = (p) => (
  <svg viewBox="0 0 120 140" {...S} strokeWidth="1.1" {...p}>
    {/* novia */}
    <circle cx="40" cy="18" r="7" />
    <path d="M34 26c-2 8-2 14 0 20h12c2-6 2-12 0-20" />
    <path d="M34 46L14 132h52L46 46" />
    <path d="M24 90c10 4 22 4 32 0M19 112c14 5 28 5 42 0" opacity=".6" />
    <path d="M33 14c-8 10-10 40-16 60" opacity=".5" />
    {/* novio */}
    <circle cx="86" cy="16" r="7" />
    <path d="M74 28h24l4 54h-8l-2 50h-6l-2-40-2 40h-6l-2-50h-8z" />
    <path d="M86 28l-4 14 4 6 4-6-4-14" />
  </svg>
);

// Separador: línea fina con una florcita y dos hojas al centro
export const Separador = (p) => (
  <svg viewBox="0 0 260 40" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" {...p}>
    <path d="M6 20h92M162 20h92" opacity=".55" />
    <path d="M98 20c8-9 16-10 22-6-6 3-13 5-22 6zM162 20c-8-9-16-10-22-6 6 3 13 5 22 6z" />
    <path d="M98 20c8 7 15 8 20 5M162 20c-8 7-15 8-20 5" opacity=".7" />
    <g transform="translate(130 20)">
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0c-3-4-3-9 0-11 3 2 3 7 0 11z" transform={`rotate(${a})`} />
      ))}
      <circle r="1.6" fill="currentColor" />
    </g>
    <circle cx="3" cy="20" r="1.2" fill="currentColor" opacity=".5" />
    <circle cx="257" cy="20" r="1.2" fill="currentColor" opacity=".5" />
  </svg>
);

// Florcitas sueltas para las esquinas
export const Florcitas = (p) => (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" {...p}>
    <path d="M10 110C30 80 50 60 92 40" />
    <path d="M30 86c-2-10 2-18 10-20-1 8-4 15-10 20zM48 70c0-10 5-17 13-18-2 8-6 14-13 18zM66 57c2-9 8-14 16-14-3 7-8 12-16 14z" />
    <path d="M28 90c10-1 17 3 19 10-8-1-14-4-19-10zM46 74c10 0 16 5 17 12-8-2-13-6-17-12z" opacity=".7" />
    {[[92, 40, 7], [104, 26, 5], [80, 22, 4.5]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy={-r * 0.9} rx={r * 0.45} ry={r * 0.9} transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.25} fill="currentColor" />
      </g>
    ))}
  </svg>
);

export const Nota = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="17.5" cy="16" r="2.5" />
  </svg>
);

export const Pin = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Sobre = (p) => (
  <svg viewBox="0 0 64 64" {...S} {...p}>
    <rect x="8" y="16" width="48" height="34" rx="2" />
    <path d="M8 18l24 18 24-18" />
  </svg>
);
