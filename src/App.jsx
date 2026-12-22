import { useEffect, useMemo, useRef, useState } from 'react';
import { BODA } from './config.js';
import portada from './assets/portada.jpg';
import {
  Iglesia, Copas, Plato, Musica, Luna, Anillos, Corazon, Ramita, Rama, Vestido, Pin,
  Separador, Florcitas, Nota,
} from './Icons.jsx';

const FECHA = new Date(BODA.fecha);

/* ───────── utilidades ───────── */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function datosDesdeUrl() {
  // La cantidad de personas va al final de la ruta: /1, /2, /4 ...
  // (opcional: ?n=Familia%20Pérez para poner el nombre en el sobre)
  const q = new URLSearchParams(window.location.search);
  const nombre = (q.get('n') || '').replace(/[<>]/g, '').trim().slice(0, 60);
  const m = window.location.pathname.match(/\/(\d{1,2})\/?$/);
  const p = m ? parseInt(m[1], 10) : 0;
  const personas = p >= 1 && p <= 20 ? p : 0; // 0 = sin indicar
  return { nombre, personas };
}

const textoPersonas = (n) => (n === 1 ? '1 persona' : `${n} personas`);

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = texto;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

function linkWhatsapp(numero, texto) {
  const base = numero ? `https://wa.me/${numero.replace(/\D/g, '')}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(texto)}`;
}

/* ───────── Sobre de apertura ───────── */

// Sello de lacre: cera con bordes ondulados, relieve, ramas de olivo y monograma.
const LACRE = (() => {
  // Contorno ondulado de la cera derramada
  const pts = [];
  for (let i = 0; i < 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    const r = 94 + 3.2 * Math.sin(a * 9 + 0.6) + 2 * Math.sin(a * 4 + 2.1) + 1.2 * Math.sin(a * 15);
    pts.push(`${(100 + r * Math.cos(a)).toFixed(2)},${(100 + r * Math.sin(a)).toFixed(2)}`);
  }
  const borde = `M${pts.join('L')}Z`;

  // Ramas de olivo siguiendo el círculo interior
  const rama = (desde, hasta, radio) => {
    const hojas = [];
    const olivas = [];
    const pasos = 9;
    for (let i = 0; i <= pasos; i++) {
      const t = desde + ((hasta - desde) * i) / pasos;
      const a = (t * Math.PI) / 180;
      const x = 100 + radio * Math.cos(a);
      const y = 100 + radio * Math.sin(a);
      const tang = t + (hasta > desde ? 90 : -90);
      const tam = 1 - (i / pasos) * 0.45;
      hojas.push({ x, y, rot: tang + 38, tam });
      hojas.push({ x, y, rot: tang - 38 + 180 * 0, tam: tam * 0.92, lado: true });
      if (i % 3 === 1) olivas.push({ x: 100 + (radio + 6) * Math.cos(a + 0.08), y: 100 + (radio + 6) * Math.sin(a + 0.08), r: 2.4 * tam });
    }
    const a1 = (desde * Math.PI) / 180, a2 = (hasta * Math.PI) / 180;
    const tallo = `M${100 + radio * Math.cos(a1)},${100 + radio * Math.sin(a1)} A${radio},${radio} 0 0,${hasta > desde ? 1 : 0} ${100 + radio * Math.cos(a2)},${100 + radio * Math.sin(a2)}`;
    return { hojas, olivas, tallo };
  };
  return { borde, ramas: [rama(205, 95, 58), rama(-70, 20, 58)] };
})();

function Relieve({ children }) {
  // Copia clara arriba-izquierda, oscura abajo-derecha, y el color encima: efecto de relieve
  return (
    <>
      <g transform="translate(-1.1 -1.1)" fill="var(--lacre-luz)" stroke="var(--lacre-luz)">{children}</g>
      <g transform="translate(1.2 1.3)" fill="var(--lacre-sombra)" stroke="var(--lacre-sombra)">{children}</g>
      <g fill="var(--lacre-medio)" stroke="var(--lacre-medio)">{children}</g>
    </>
  );
}

function SelloLacre() {
  const ramas = LACRE.ramas.map((r, k) => (
    <g key={k}>
      <path d={r.tallo} fill="none" strokeWidth="1.1" />
      {r.hojas.map((h, i) => (
        <ellipse
          key={i}
          cx={h.x}
          cy={h.y}
          rx={2.3 * h.tam}
          ry={6.4 * h.tam}
          transform={`rotate(${h.lado ? h.rot - 76 : h.rot} ${h.x} ${h.y}) translate(0 ${-5.5 * h.tam})`}
          stroke="none"
        />
      ))}
      {r.olivas.map((o, i) => (
        <circle key={'o' + i} cx={o.x} cy={o.y} r={o.r} stroke="none" />
      ))}
    </g>
  ));
  return (
    <svg viewBox="-6 -6 212 212" className="sello-svg" aria-hidden="true">
      <defs>
        <radialGradient id="cera" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#8f9e73" />
          <stop offset=".45" stopColor="#6b7b53" />
          <stop offset="1" stopColor="#3f4b31" />
        </radialGradient>
        <radialGradient id="hueco" cx="62%" cy="68%" r="80%">
          <stop offset="0" stopColor="#7d8c62" />
          <stop offset=".7" stopColor="#647450" />
          <stop offset="1" stopColor="#4a5739" />
        </radialGradient>
        <linearGradient id="filo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c3cfa6" stopOpacity=".9" />
          <stop offset=".5" stopColor="#c3cfa6" stopOpacity="0" />
          <stop offset="1" stopColor="#26301d" stopOpacity=".6" />
        </linearGradient>
        <filter id="sombra-lacre" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.5" dy="4" stdDeviation="3.5" floodColor="#2a3020" floodOpacity=".35" />
        </filter>
        <filter id="brillo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Cera */}
      <path d={LACRE.borde} fill="url(#cera)" filter="url(#sombra-lacre)" />
      <path d={LACRE.borde} fill="none" stroke="url(#filo)" strokeWidth="2.2" />
      {/* Hundido donde apoyó el sello */}
      <circle cx="100" cy="100" r="72" fill="url(#hueco)" />
      <circle cx="100" cy="100" r="72" fill="none" stroke="url(#filo)" strokeWidth="2" transform="rotate(180 100 100)" />

      <Relieve>
        <circle cx="100" cy="100" r="67" fill="none" strokeWidth="1.2" />
        {ramas}
        <text x="70" y="100" textAnchor="middle" className="lacre-letra" stroke="none">E</text>
        <text x="131" y="138" textAnchor="middle" className="lacre-letra" stroke="none">A</text>
        <text x="100" y="121" textAnchor="middle" className="lacre-amp" stroke="none">&amp;</text>
      </Relieve>

      {/* Brillo de la cera */}
      <ellipse cx="68" cy="44" rx="30" ry="12" fill="#fff" opacity=".22" filter="url(#brillo)" transform="rotate(-28 68 44)" />
    </svg>
  );
}

// Apertura en etapas: el sello se parte → la solapa se dobla hacia atrás →
// sube la tarjeta → todo se desvanece y aparece la portada.
const ETAPAS = [
  ['roto', 0],
  ['solapa', 450],
  ['sale', 1150],
  ['fin', 2100],
];
const DURACION = 2700;

function Sobre({ invitado, personas, onAbrir, onFin }) {
  const [etapa, setEtapa] = useState('');
  const abrir = () => {
    if (etapa) return;
    onAbrir();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEtapa('simple');
      setTimeout(onFin, 600);
      return;
    }
    ETAPAS.forEach(([e, t]) => setTimeout(() => setEtapa(e), t));
    setTimeout(onFin, DURACION);
  };
  const paso = ['roto', 'solapa', 'sale', 'fin'].indexOf(etapa);
  const clases = ['sobre', etapa === 'simple' ? 'simple' : '']
    .concat(['roto', 'solapa', 'sale', 'fin'].filter((_, i) => i <= paso))
    .join(' ');

  return (
    <div className={clases} role="dialog" aria-label="Invitación">
      <div className="sobre-encabezado">
        {invitado ? (
          <p className="sobre-para">
            <span>Para</span>
            {invitado}
          </p>
        ) : (
          <p className="sobre-para">
            <span>Tenemos algo</span>que contarte
          </p>
        )}
        {personas > 0 && <p className="sobre-cupo">Invitación para {textoPersonas(personas)}</p>}
      </div>

      <div className="env">
        <div className="env-fondo" />
        <div className="env-carta">
          <Ramita className="env-carta-rama" />
          <p className="script">Estefi &amp; Ale</p>
          <span>03 · 04 · 2027</span>
        </div>
        <div className="env-frente" />
        <div className="env-solapa" />
        <button className="sello" onClick={abrir} aria-label="Abrir la invitación">
          <span className="sello-mitad izq"><SelloLacre /></span>
          <span className="sello-mitad der"><SelloLacre /></span>
        </button>
      </div>

      <p className="sobre-tip">Tocá el sello para abrir</p>
    </div>
  );
}

/* ───────── Reproductor ───────── */

function Reproductor({ audioRef, disponible }) {
  const [sonando, setSonando] = useState(false);
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const up = () => setProg(a.duration ? a.currentTime / a.duration : 0);
    const on = () => setSonando(true);
    const off = () => setSonando(false);
    a.addEventListener('timeupdate', up);
    a.addEventListener('play', on);
    a.addEventListener('pause', off);
    return () => {
      a.removeEventListener('timeupdate', up);
      a.removeEventListener('play', on);
      a.removeEventListener('pause', off);
    };
  }, [audioRef]);
  if (!disponible) return null;
  const toggle = () => (audioRef.current.paused ? audioRef.current.play() : audioRef.current.pause());
  return (
    <div className="player reveal">
      <p>Dale play a nuestra canción</p>
      <div className="player-row">
        <button className="play" onClick={toggle} aria-label={sonando ? 'Pausar música' : 'Reproducir música'}>
          {sonando ? (
            <svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
          )}
        </button>
        <div className="barra"><span style={{ width: `${prog * 100}%` }} /></div>
        <div className={`ondas ${sonando ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

/* ───────── Cuenta regresiva ───────── */

function CuentaRegresiva() {
  const [ahora, setAhora] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, FECHA.getTime() - ahora);
  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff / 36e5) % 24);
  const m = Math.floor((diff / 6e4) % 60);
  const s = Math.floor((diff / 1e3) % 60);
  if (diff === 0) {
    return <p className="script grande">¡Llegó el gran día!</p>;
  }
  return (
    <div className="countdown">
      {[
        [d, 'días'],
        [h, 'horas'],
        [m, 'min'],
        [s, 'seg'],
      ].map(([n, l]) => (
        <div key={l}>
          <strong>{String(n).padStart(2, '0')}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

/* ───────── Calendario ───────── */

function Calendario() {
  const y = 2027, mes = 3; // abril
  const primero = new Date(y, mes, 1).getDay(); // 0 = domingo
  const offset = (primero + 6) % 7; // semana empieza en lunes
  const dias = new Date(y, mes + 1, 0).getDate();
  const celdas = [...Array(offset).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)];
  return (
    <div className="calendario">
      <p className="cal-mes script">Abril</p>
      <div className="cal-grid">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
          <b key={i}>{d}</b>
        ))}
        {celdas.map((n, i) =>
          n === 3 ? (
            <span key={i} className="cal-dia elegido">
              <Corazon className="cal-corazon" />
              <em>{n}</em>
            </span>
          ) : (
            <span key={i} className="cal-dia">{n || ''}</span>
          )
        )}
      </div>
      <p className="cal-anio">2027</p>
    </div>
  );
}

function linkGoogleCalendar() {
  const ini = '20270403T200000Z';
  const fin = '20270404T080000Z';
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Casamiento ${BODA.novios}`,
    dates: `${ini}/${fin}`,
    location: `${BODA.ceremonia.lugar}, ${BODA.ceremonia.ciudad}`,
    details: `Ceremonia ${BODA.ceremonia.hora} en ${BODA.ceremonia.lugar} (${BODA.ceremonia.ciudad}). Luego, fiesta en ${BODA.fiesta.lugar}. ¡Te esperamos!`,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

function descargarIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CuboCode//Invitacion//ES',
    'BEGIN:VEVENT',
    'UID:boda-estefi-ale-20270403@cubocode',
    'DTSTAMP:20261218T000000Z',
    'DTSTART:20270403T200000Z',
    'DTEND:20270404T080000Z',
    `SUMMARY:Casamiento ${BODA.novios}`,
    `LOCATION:${BODA.ceremonia.lugar}\\, ${BODA.ceremonia.ciudad}`,
    `DESCRIPTION:Ceremonia ${BODA.ceremonia.hora}. Luego fiesta en ${BODA.fiesta.lugar}.`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:¡Mañana es el casamiento de Estefi & Ale!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'casamiento-estefi-y-ale.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ───────── Confirmación ───────── */

function Confirmacion({ invitado, personas }) {
  const max = personas || 6;
  const [f, setF] = useState({ nombre: invitado, asiste: 'si', cantidad: String(personas || 1), menu: 'Ninguna', cancion: '', mensaje: '', website: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value.slice(0, 300) });

  const enviar = (e) => {
    e.preventDefault();
    const numero = e.nativeEvent.submitter?.dataset.numero || '';
    if (f.website) return; // trampa para robots
    if (f.nombre.trim().length < 2) {
      setError('Contanos tu nombre, así sabemos quién confirma 😊');
      return;
    }
    setError('');
    const l = [`¡Hola ${BODA.novios}! 💍`, ''];
    if (f.asiste === 'si') {
      l.push(`✅ *${f.nombre.trim()}* confirma asistencia al casamiento.`);
      l.push(personas ? `👥 Personas: ${f.cantidad} de ${personas}` : `👥 Personas: ${f.cantidad}`);
      if (f.menu !== 'Ninguna') l.push(`🍽️ Menú especial: ${f.menu}`);
      if (f.cancion.trim()) l.push(`🎶 Canción que no puede faltar: ${f.cancion.trim()}`);
    } else {
      l.push(`😢 *${f.nombre.trim()}* no podrá asistir.`);
    }
    if (f.mensaje.trim()) l.push('', `💌 ${f.mensaje.trim()}`);
    window.open(linkWhatsapp(numero, l.join('\n')), '_blank', 'noopener');
  };

  return (
    <form className="rsvp" onSubmit={enviar} noValidate>
      <label>
        Nombre y apellido
        <input value={f.nombre} onChange={set('nombre')} maxLength={60} autoComplete="name" placeholder="Ej: Familia Pérez" />
      </label>

      <div className="opciones" role="radiogroup" aria-label="¿Asistís?">
        <button type="button" className={f.asiste === 'si' ? 'sel' : ''} onClick={() => setF({ ...f, asiste: 'si' })}>
          ¡Sí, voy!
        </button>
        <button type="button" className={f.asiste === 'no' ? 'sel' : ''} onClick={() => setF({ ...f, asiste: 'no' })}>
          No podré ir
        </button>
      </div>

      {f.asiste === 'si' && (
        <>
          <div className="fila">
            <label>
              {personas ? `Van (de ${personas})` : 'Personas'}
              <select value={f.cantidad} onChange={set('cantidad')}>
                {Array.from({ length: max }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
            <label>
              Menú especial
              <select value={f.menu} onChange={set('menu')}>
                {['Ninguna', 'Vegetariano', 'Vegano', 'Celíaco (sin TACC)', 'Otro (lo aclaro abajo)'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <label>
            Una canción que no puede faltar
            <input value={f.cancion} onChange={set('cancion')} maxLength={80} placeholder="¡Te la pasamos en la fiesta!" />
          </label>
        </>
      )}

      <label>
        Un mensajito para los novios <small>(opcional)</small>
        <textarea value={f.mensaje} onChange={set('mensaje')} rows={3} maxLength={300} />
      </label>

      {/* Campo trampa: los humanos no lo ven */}
      <input className="trampa" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" name="website" />

      {error && <p className="error">{error}</p>}
      <p className="rsvp-envio">Confirmar por WhatsApp a…</p>
      <div className="opciones">
        {BODA.whatsapp.map((w) => (
          <button key={w.numero} className="btn lleno wa" type="submit" data-numero={w.numero}>
            {w.nombre}
          </button>
        ))}
      </div>
    </form>
  );
}

/* ───────── Detalles finos ───────── */

function Galeria() {
  const [abierta, setAbierta] = useState(-1);
  const fotos = BODA.fotos;
  useEffect(() => {
    if (abierta < 0) return;
    const tecla = (e) => {
      if (e.key === 'Escape') setAbierta(-1);
      if (e.key === 'ArrowRight') setAbierta((i) => (i + 1) % fotos.length);
      if (e.key === 'ArrowLeft') setAbierta((i) => (i - 1 + fotos.length) % fotos.length);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [abierta, fotos.length]);
  if (!fotos.length) return null;
  return (
    <section className="seccion crema galeria-sec">
      <p className="etiqueta reveal">Momentos</p>
      <h2 className="script titulo reveal">Nosotros</h2>
      <div className="galeria reveal">
        {fotos.map((src, i) => (
          <button key={src} className="galeria-foto" onClick={() => setAbierta(i)} aria-label={`Ver foto ${i + 1}`}>
            <img src={import.meta.env.BASE_URL + src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {fotos.length > 1 && <p className="galeria-tip">Deslizá para ver más →</p>}
      {abierta >= 0 && (
        <div className="visor" role="dialog" aria-label="Foto ampliada" onClick={() => setAbierta(-1)}>
          <img src={import.meta.env.BASE_URL + fotos[abierta]} alt="" />
          <button className="visor-cerrar" aria-label="Cerrar">×</button>
        </div>
      )}
    </section>
  );
}

function Petalos() {
  const [ver, setVer] = useState(true);
  const petalos = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        dur: 6 + Math.random() * 4,
        size: 8 + Math.random() * 10,
        giro: Math.random() * 360,
        x: (Math.random() - 0.5) * 120,
      })),
    []
  );
  useEffect(() => {
    const t = setTimeout(() => setVer(false), 12000);
    return () => clearTimeout(t);
  }, []);
  if (!ver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  return (
    <div className="petalos" aria-hidden="true">
      {petalos.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.3,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--giro': `${p.giro}deg`,
            '--x': `${p.x}px`,
          }}
        />
      ))}
    </div>
  );
}

function MusicaFlotante({ audioRef }) {
  const [sonando, setSonando] = useState(!audioRef.current?.paused);
  useEffect(() => {
    const a = audioRef.current;
    const on = () => setSonando(true);
    const off = () => setSonando(false);
    a.addEventListener('play', on);
    a.addEventListener('pause', off);
    return () => {
      a.removeEventListener('play', on);
      a.removeEventListener('pause', off);
    };
  }, [audioRef]);
  const toggle = () => (audioRef.current.paused ? audioRef.current.play() : audioRef.current.pause());
  return (
    <button className={`musica-flotante ${sonando ? 'on' : ''}`} onClick={toggle} aria-label={sonando ? 'Pausar música' : 'Reproducir música'}>
      <Nota />
    </button>
  );
}

const Divisor = ({ claro }) => <Separador className={`divisor reveal ${claro ? 'claro' : ''}`} aria-hidden="true" />;

export default function App() {
  const datos = useMemo(datosDesdeUrl, []);
  return <Invitacion invitado={datos.nombre} personas={datos.personas} />;
}

function Invitacion({ invitado, personas }) {
  const [abierto, setAbierto] = useState(false);
  const [musica, setMusica] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const audioRef = useRef(null);
  useReveal();

  useEffect(() => {
    document.body.style.overflow = abierto ? '' : 'hidden';
  }, [abierto]);

  const abrir = () => {
    const a = audioRef.current;
    if (a && musica) a.play().catch(() => {});
  };

  const copiarAlias = async () => {
    if (await copiar(BODA.tarjeta.alias)) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    }
  };

  return (
    <>
      {/* Para música: poner un archivo "musica.mp3" en la carpeta public/ */}
      <audio ref={audioRef} src={import.meta.env.BASE_URL + 'musica.mp3'} loop preload="auto" onCanPlay={() => setMusica(true)} />

      {!abierto && <Sobre invitado={invitado} personas={personas} onAbrir={abrir} onFin={() => setAbierto(true)} />}
      {abierto && <Petalos />}
      {abierto && musica && <MusicaFlotante audioRef={audioRef} />}

      <div className="fondo" style={{ backgroundImage: `url(${portada})` }} aria-hidden="true" />

      <main className={`invitacion ${abierto ? 'abierta' : ''}`}>
        {/* PORTADA */}
        <header className="portada">
          <img src={portada} alt="Estefi y Ale tomados de la mano frente al lago y las montañas. Save the date, 03/04/27" />
          <div className="portada-flecha" aria-hidden="true">
            <span />
          </div>
        </header>

        {/* MÚSICA + INTRO */}
        <section className="seccion verde intro">
          <Reproductor audioRef={audioRef} disponible={musica} />
          <Ramita className="ramita reveal" />
          <p className="reveal texto-intro">
            Después de cada mate compartido, cada viaje, cada risa y cada sueño que construimos de la mano,
            decidimos dar el paso más lindo de nuestra historia…
          </p>
          <h1 className="script titular reveal">¡Nos casamos!</h1>
          <p className="reveal texto-intro chico">
            {invitado ? `${invitado}, nos` : 'Nos'} encantaría que seas parte de este día tan especial.
          </p>
        </section>

        <Galeria />

        {/* CUENTA REGRESIVA */}
        <section className="seccion piedra">
          <p className="etiqueta reveal">Faltan</p>
          <div className="reveal">
            <CuentaRegresiva />
          </div>
          <p className="countdown-nota reveal">para el gran día</p>
        </section>

        {/* CALENDARIO */}
        <section className="seccion crema">
          <Rama className="rama izq" />
          <Rama className="rama der" />
          <div className="reveal">
            <Calendario />
          </div>
          <p className="fecha-larga reveal">{BODA.fechaTexto}</p>
          <p className="fecha-hora reveal">17:00 hs · Monteros, Tucumán</p>
          <div className="botones reveal">
            <a className="btn" href={linkGoogleCalendar()} target="_blank" rel="noopener noreferrer">Google Calendar</a>
            <button className="btn" onClick={descargarIcs}>iPhone / Outlook</button>
          </div>
        </section>

        {/* LUGARES */}
        <section className="seccion verde lugares">
          {[
            [BODA.ceremonia, Iglesia],
            [BODA.fiesta, Copas],
          ].map(([l, Icono]) => (
            <article className="lugar reveal" key={l.titulo}>
              {l === BODA.fiesta && <Separador className="divisor claro" aria-hidden="true" />}
              <Icono className="lugar-icono" />
              <p className="etiqueta">{l.titulo}</p>
              <h2>{l.lugar}</h2>
              <p className="lugar-ciudad">{l.ciudad}</p>
              <p className="lugar-hora">{l.hora}</p>
              <a className="btn claro con-pin" href={l.mapa} target="_blank" rel="noopener noreferrer">
                <Pin className="pin" aria-hidden="true" />
                Cómo llegar
              </a>
            </article>
          ))}
        </section>

        {/* ITINERARIO */}
        <section className="seccion crema">
          <p className="etiqueta reveal">El gran día</p>
          <h2 className="script titulo reveal">Itinerario</h2>
          <ol className="timeline">
            {[
              [Iglesia, 'Ceremonia religiosa', '17:00 hs', BODA.ceremonia.lugar],
              [Anillos, 'Ceremonia civil', '18:30 hs', BODA.fiesta.lugar],
              [Copas, 'Recepción', 'Después del civil', 'Brindamos juntos'],
              [Plato, 'Cena', '', 'A la mesa con los que más queremos'],
              [Musica, '¡A bailar!', '', 'Que no pare la música'],
              [Luna, 'Fin de fiesta', '', 'Con el corazón lleno'],
            ].map(([Icono, t, h, d], i) => (
              <li key={t} className={`reveal ${i % 2 ? 'der' : 'izq'}`} style={{ transitionDelay: `${i * 0.06}s` }}>
                <Icono className="tl-icono" />
                <div className="tl-punto"><Corazon /></div>
                <div className="tl-texto">
                  <h3 className="script">{t}</h3>
                  {h && <strong>{h}</strong>}
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* DRESS CODE */}
        <section className="seccion piedra">
          <Florcitas className="florcitas abajo-izq" aria-hidden="true" />
          <p className="etiqueta reveal">Cómo venir</p>
          <h2 className="script titulo reveal">Dress code</h2>
          <Vestido className="vestido reveal" />
          <p className="dress-estilo reveal">Elegante</p>
          <p className="reveal texto">
            El blanco y los colores pasteles están reservados para la novia.
          </p>
          <div className="paleta reveal" aria-label="Colores reservados para la novia">
            {['#ffffff', '#f7f2e7', '#efe4d0', '#e9dcc5', '#f3e6e3'].map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
          <p className="paleta-nota reveal">Estos tonos, ¡mejor dejarlos para Estefi! 🤍</p>
        </section>

        {/* TARJETA */}
        <section className="seccion verde">
          <div className="papel reveal">
            <Anillos className="papel-icono" />
            <h2 className="script">Tu presencia es nuestro mejor regalo</h2>
            <p>
              Para acompañarnos en esta celebración te pedimos que abones el valor de tu tarjeta.
            </p>
            {personas > 0 && (
              <p className="cupo">
                <small>Tu invitación es para</small>
                {textoPersonas(personas)}
              </p>
            )}
            <p className="valor">
              <small>{personas > 1 ? 'Valor por persona' : 'Valor de la tarjeta'}</small>
              {BODA.tarjeta.valor}
            </p>
            <div className="alias">
              <small>Alias</small>
              <strong>{BODA.tarjeta.alias}</strong>
              <button className="btn lleno" onClick={copiarAlias}>
                {copiado ? '¡Copiado! ✓' : 'Copiar alias'}
              </button>
            </div>
          </div>
        </section>

        {/* CONFIRMACIÓN */}
        <section className="seccion crema">
          <Florcitas className="florcitas arriba-der" aria-hidden="true" />
          <p className="etiqueta reveal">Confirmación</p>
          <h2 className="script titulo reveal">¿Nos acompañás?</h2>
          <p className="texto reveal">Confirmanos tu asistencia, ¡nos ayuda muchísimo con la organización!</p>
          <div className="reveal">
            <Confirmacion invitado={invitado} personas={personas} />
          </div>
        </section>

        {/* CIERRE */}
        <footer className="cierre">
          <div className="cierre-foto" style={{ backgroundImage: `url(${portada})` }} />
          <div className="cierre-texto">
            <Ramita className="ramita" />
            <p className="script grande">¡Te esperamos!</p>
            <p className="nombres">{BODA.novios.toUpperCase()}</p>
            <p className="fecha-corta">03 · 04 · 2027</p>
          </div>
          <p className="firma">Hecho con amor · Cubo</p>
        </footer>
      </main>
    </>
  );
}
