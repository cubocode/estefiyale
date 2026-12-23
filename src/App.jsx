import { useEffect, useMemo, useRef, useState } from 'react';
import { BODA } from './config.js';
import { Iglesia, Copas, Plato, Musica, Luna, Anillos, Corazon, Vestido, Pin } from './Icons.jsx';
import { Guirnalda, Ramita, Laurel, Borde } from './Flores.jsx';

const FECHA = new Date(BODA.fecha);

/* ───────── utilidades ───────── */

function useReveal(activo) {
  useEffect(() => {
    if (!activo) return;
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
  }, [activo]);
}

function datosDesdeUrl() {
  // La cantidad de personas va al final de la ruta: /1, /2, /4 ...
  // (opcional: ?n=Familia%20Pérez para poner el nombre)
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

/* ───────── Calendario ───────── */

function linkGoogleCalendar() {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Casamiento ${BODA.novios}`,
    dates: '20270403T200000Z/20270404T080000Z',
    location: `${BODA.ceremonia.lugar}, ${BODA.ceremonia.ciudad}`,
    details: `Ceremonia ${BODA.ceremonia.hora} en ${BODA.ceremonia.lugar} (${BODA.ceremonia.ciudad}). Civil 18:30 hs y fiesta en ${BODA.fiesta.lugar} (${BODA.fiesta.ciudad}). ¡Te esperamos!`,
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
    `DESCRIPTION:Ceremonia ${BODA.ceremonia.hora}. Civil 18:30 hs y fiesta en ${BODA.fiesta.lugar}.`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:¡Mañana es el casamiento de Estefi & Alejandro!',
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

function Agendar() {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="agendar">
      <button className="btn" onClick={() => setAbierto(!abierto)} aria-expanded={abierto}>
        Agendar
      </button>
      {abierto && (
        <div className="agendar-opciones">
          <a href={linkGoogleCalendar()} target="_blank" rel="noopener noreferrer">Google Calendar</a>
          <button onClick={descargarIcs}>iPhone / Outlook</button>
        </div>
      )}
    </div>
  );
}

/* ───────── Corazón de carga ───────── */

function Cargando({ saliendo }) {
  return (
    <div className={`cargando papel ${saliendo ? 'saliendo' : ''}`} role="status" aria-label="Cargando la invitación">
      <svg viewBox="0 0 64 58" className="cargando-corazon" aria-hidden="true">
        <path d="M32 56S4 38.5 4 19.5C4 10 11.2 3 19.8 3 25.3 3 29.6 6 32 10.4 34.4 6 38.7 3 44.2 3 52.8 3 60 10 60 19.5 60 38.5 32 56 32 56Z" />
      </svg>
    </div>
  );
}

/* ───────── Calendario ───────── */

function Calendario() {
  const y = 2027, mes = 3; // abril
  const offset = (new Date(y, mes, 1).getDay() + 6) % 7; // semana empieza en lunes
  const dias = new Date(y, mes + 1, 0).getDate();
  const celdas = [...Array(offset).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)];
  return (
    <div className="calendario">
      <p className="cal-mes">Abril</p>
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

/* ───────── Bienvenida ───────── */

function Bienvenida({ personas, invitado, onSalir, onEntrar }) {
  const [saliendo, setSaliendo] = useState(false);
  const entrar = () => {
    setSaliendo(true);
    onSalir(); // la portada empieza a aparecer mientras se va la bienvenida
    setTimeout(onEntrar, 900);
  };
  return (
    <div className={`bienvenida papel ${saliendo ? 'saliendo' : ''}`} role="dialog" aria-label="Bienvenida">
      <Guirnalda />
      <div className="bienvenida-centro">
        <Nombres />
        <span className="linea-oro" />
        <p className="subtitulo-oro">Nuestra Boda</p>
        {invitado && (
          <p className="bienvenida-para">
            <strong>{invitado}</strong>
          </p>
        )}
        <button className="btn" onClick={entrar}>Ingresar</button>
      </div>
      <Guirnalda abajo />
    </div>
  );
}

const Nombres = ({ chico }) => (
  <h1 className={`nombres ${chico ? 'chico' : ''}`}>
    <span>{BODA.novia}</span>
    <i aria-label="y">&amp;</i>
    <span>{BODA.novio}</span>
  </h1>
);

/* ───────── Cuenta regresiva ───────── */

function CuentaRegresiva() {
  const [ahora, setAhora] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, FECHA.getTime() - ahora);
  if (diff === 0) return <p className="subtitulo-oro">¡Llegó el gran día!</p>;
  const partes = [
    [Math.floor(diff / 864e5), 'días'],
    [Math.floor((diff / 36e5) % 24), 'hs'],
    [Math.floor((diff / 6e4) % 60), 'min'],
    [Math.floor((diff / 1e3) % 60), 'seg'],
  ];
  return (
    <div className="countdown">
      {partes.map(([n, l]) => (
        <div key={l}>
          <strong>{n}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

/* ───────── Carrusel de fotos ───────── */

function Carrusel({ fotos }) {
  const pista = useRef(null);
  const [actual, setActual] = useState(0);
  const [visor, setVisor] = useState(-1);
  const pausa = useRef(false);

  const ir = (i) => {
    const el = pista.current;
    const hijo = el?.children[i];
    if (hijo) el.scrollTo({ left: hijo.offsetLeft - (el.clientWidth - hijo.clientWidth) / 2, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const alMover = () => {
      const centro = el.scrollLeft + el.clientWidth / 2;
      let mejor = 0;
      [...el.children].forEach((c, i) => {
        if (Math.abs(c.offsetLeft + c.clientWidth / 2 - centro) < Math.abs(el.children[mejor].offsetLeft + el.children[mejor].clientWidth / 2 - centro)) mejor = i;
      });
      setActual(mejor);
    };
    el.addEventListener('scroll', alMover, { passive: true });
    const tocar = () => (pausa.current = true);
    el.addEventListener('pointerdown', tocar);
    return () => {
      el.removeEventListener('scroll', alMover);
      el.removeEventListener('pointerdown', tocar);
    };
  }, []);

  // Avanza sola cada 4 segundos, hasta que el invitado la toca
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      if (!pausa.current && visor < 0) ir((actual + 1) % fotos.length);
    }, 4000);
    return () => clearInterval(t);
  }, [actual, fotos.length, visor]);

  useEffect(() => {
    if (visor < 0) return;
    const tecla = (e) => {
      if (e.key === 'Escape') setVisor(-1);
      if (e.key === 'ArrowRight') setVisor((i) => (i + 1) % fotos.length);
      if (e.key === 'ArrowLeft') setVisor((i) => (i - 1 + fotos.length) % fotos.length);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [visor, fotos.length]);

  return (
    <>
      <div className="carrusel" ref={pista}>
        {fotos.map((src, i) => (
          <button key={src} className={`carrusel-foto ${i === actual ? 'activa' : ''}`} onClick={() => setVisor(i)} aria-label={`Ver foto ${i + 1}`}>
            <img src={import.meta.env.BASE_URL + src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <div className="puntos">
        {fotos.map((_, i) => (
          <button key={i} className={i === actual ? 'activo' : ''} onClick={() => { pausa.current = true; ir(i); }} aria-label={`Ir a la foto ${i + 1}`} />
        ))}
      </div>
      {visor >= 0 && (
        <div className="visor" role="dialog" aria-label="Foto ampliada" onClick={() => setVisor(-1)}>
          <img src={import.meta.env.BASE_URL + fotos[visor]} alt="" />
          <button className="visor-cerrar" aria-label="Cerrar">×</button>
        </div>
      )}
    </>
  );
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
                {['Ninguna', 'Vegetariano', 'Celíaco (sin TACC)', 'Otro (lo aclaro abajo)'].map((o) => <option key={o}>{o}</option>)}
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
          <button key={w.numero} className="btn" type="submit" data-numero={w.numero}>
            {w.nombre}
          </button>
        ))}
      </div>
    </form>
  );
}

/* ───────── Piezas de diseño ───────── */

const Titulo = ({ children, sub }) => (
  <>
    <h2 className="titulo reveal">{children}</h2>
    {sub && <p className="subtitulo reveal">{sub}</p>}
  </>
);

// Bloque con borde de papel irregular arriba y, si se pide, guirnalda colgando
const Bloque = ({ tono = 'blanco', flores, className = '', children }) => (
  <section className={`bloque ${tono} ${className}`}>
    <Borde className="borde-arriba" />
    {flores && <Guirnalda className="bloque-flores" />}
    <div className="bloque-contenido">{children}</div>
  </section>
);

// Ícono con movimiento propio que se repite (como en las invitaciones animadas)
const CorazonChico = () => (
  <svg viewBox="0 0 24 22" className="corazon-chico" aria-hidden="true">
    <path d="M12 20S2 13.5 2 7.2C2 4 4.4 2 7 2c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 2.6 0 5 2 5 5.2C22 13.5 12 20 12 20Z" />
  </svg>
);

function Animado({ tipo, children }) {
  return (
    <div className={`animado anim-${tipo}`}>
      {children}
      {(tipo === 'anillos' || tipo === 'novios') && (
        <>
          <CorazonChico />
          <CorazonChico />
        </>
      )}
      {tipo === 'copas' && (
        <span className="chispas" aria-hidden="true">
          <i /><i /><i />
        </span>
      )}
      {tipo === 'camara' && <span className="flash" aria-hidden="true" />}
    </div>
  );
}

/* ───────── App ───────── */

export default function App() {
  const datos = useMemo(datosDesdeUrl, []);
  return <Invitacion invitado={datos.nombre} personas={datos.personas} />;
}

function Invitacion({ invitado, personas }) {
  const [adentro, setAdentro] = useState(false);
  const [entrando, setEntrando] = useState(false);
  const [carga, setCarga] = useState('si'); // si → saliendo → no
  useEffect(() => {
    // Late al menos 1,6 s y espera a que estén las letras
    const minimo = new Promise((r) => setTimeout(r, 1600));
    Promise.all([minimo, document.fonts?.ready]).then(() => {
      setCarga('saliendo');
      setTimeout(() => setCarga('no'), 700);
    });
  }, []);
  const [copiado, setCopiado] = useState(false);
  useReveal(adentro);

  useEffect(() => {
    document.body.style.overflow = adentro ? '' : 'hidden';
  }, [adentro]);

  const copiarAlias = async () => {
    if (await copiar(BODA.tarjeta.alias)) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    }
  };

  const lugares = [
    { ...BODA.ceremonia, titulo: 'Ceremonia', Icono: Anillos, anim: 'anillos', dia: 'Sábado 3 de Abril · 17 hs' },
    { ...BODA.fiesta, titulo: 'Civil y Fiesta', Icono: Copas, anim: 'copas', dia: 'Sábado 3 de Abril · Civil 18:30 hs' },
  ];

  return (
    <>
      {carga !== 'no' && <Cargando saliendo={carga === 'saliendo'} />}
      {!adentro && carga !== 'si' && <Bienvenida personas={personas} invitado={invitado} onSalir={() => setEntrando(true)} onEntrar={() => setAdentro(true)} />}

      <main className={`invitacion papel ${entrando ? 'adentro' : 'esperando'}`}>
        {/* PORTADA */}
        <header className="portada">
          <Guirnalda />
          <div className="portada-centro">
            <div className="portada-fecha">
              <Ramita espejo />
              <span>03.04.2027</span>
              <Ramita />
            </div>
            <Nombres />
            <figure className="versiculo">
              <blockquote>
                <p>El amor es paciente y bondadoso.</p>
                <p>Todo lo disculpa, todo lo cree, todo lo espera, todo lo soporta.</p>
              </blockquote>
              <div className="versiculo-adorno" aria-hidden="true">
                <span />
                <svg viewBox="0 0 60 16">
                  <path d="M12 13S7 9.8 7 6.6C7 5 8.2 4 9.5 4c1 0 1.9.6 2.5 1.5.6-.9 1.5-1.5 2.5-1.5C15.8 4 17 5 17 6.6 17 9.8 12 13 12 13ZM30 15S22 10 22 5.2C22 2.8 23.9 1 26 1c1.6 0 3 .9 4 2.4 1-1.5 2.4-2.4 4-2.4 2.1 0 4 1.8 4 4.2C38 10 30 15 30 15ZM48 13S43 9.8 43 6.6C43 5 44.2 4 45.5 4c1 0 1.9.6 2.5 1.5.6-.9 1.5-1.5 2.5-1.5C51.8 4 53 5 53 6.6 53 9.8 48 13 48 13Z" />
                </svg>
                <span />
              </div>
              <figcaption>Corintios 13:4-7</figcaption>
            </figure>
          </div>
          <Guirnalda abajo />
        </header>

        {/* CUENTA REGRESIVA */}
        <section className="seccion">
          <Titulo>Falta</Titulo>
          <div className="reveal">
            <CuentaRegresiva />
          </div>
          <div className="reveal"><Corazon className="corazon-oro" /></div>
        </section>

        {/* CALENDARIO */}
        <Bloque tono="gris" flores>
          <div className="reveal">
            <Calendario />
          </div>
          <p className="fecha-larga reveal">{BODA.fechaTexto}</p>
          <div className="reveal">
            <Agendar />
          </div>
        </Bloque>

        {/* INVITADOS */}
        <Bloque tono="blanco" flores>
          {personas > 0 && <div className="circulo-oro reveal">{personas}</div>}
          <h2 className="titulo reveal">{personas === 1 ? 'Invitado' : 'Invitados'}</h2>
          {personas > 0 && <p className="nota reveal">(invitación para {textoPersonas(personas)})</p>}
          {invitado && <p className="chip reveal">{invitado}</p>}
          <p className="subtitulo reveal">Queremos compartir este día tan especial con {personas > 1 ? 'ustedes' : 'vos'}.</p>
        </Bloque>

        {/* CEREMONIA Y FIESTA */}
        <section className="seccion lugares">
          {lugares.map(({ titulo, Icono, anim, dia, lugar, ciudad, mapa }) => (
            <article className="tarjeta reveal" key={titulo}>
              <Animado tipo={anim}><Icono className="icono-oro" /></Animado>
              <h2 className="titulo">{titulo}</h2>
              <Laurel />
              <h3>Día</h3>
              <p className="dato">{dia}</p>
              <Agendar />
              <h3>Lugar</h3>
              <p className="dato">
                {lugar}
                <br />
                {ciudad}
              </p>
              <a className="btn" href={mapa} target="_blank" rel="noopener noreferrer">
                <Pin className="pin" aria-hidden="true" />
                ¿Cómo llegar?
              </a>
            </article>
          ))}
        </section>

        {/* CARRUSEL */}
        {BODA.fotos.length > 0 && (
          <section className="seccion galeria">
            <Titulo sub="Un minuto, un segundo, un instante que queda para siempre">Retratos de Nuestro Amor</Titulo>
            <div className="reveal"><Animado tipo="camara"><svg className="icono-oro camara" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true">
              <rect x="8" y="20" width="48" height="32" rx="4" />
              <path d="M22 20l4-7h12l4 7" />
              <circle cx="32" cy="36" r="10" />
              <circle cx="32" cy="36" r="5" />
              <path d="M46 26h4" />
            </svg></Animado></div>
            <div className="reveal">
              <Carrusel fotos={BODA.fotos} />
            </div>
          </section>
        )}

        {/* ITINERARIO */}
        <Bloque tono="gris" flores>
          <Titulo sub="Así vamos a vivir el gran día">Itinerario</Titulo>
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
                <div className="tl-punto" />
                <div className="tl-texto">
                  <h3>{t}</h3>
                  {h && <strong>{h}</strong>}
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Bloque>

        {/* DRESS CODE */}
        <section className="seccion">
          <article className="tarjeta reveal">
            <Animado tipo="novios"><Vestido className="icono-oro vestido" /></Animado>
            <h2 className="titulo">Dress Code</h2>
            <Laurel />
            <p className="dress-estilo">Elegante</p>
            <p className="dato">El blanco y los colores pasteles están reservados para la novia.</p>
          </article>
        </section>

        {/* TARJETA */}
        <Bloque tono="gris" flores>
          <div className="reveal"><Animado tipo="regalo"><svg className="icono-oro regalo" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <rect x="10" y="26" width="44" height="10" rx="1.5" />
            <path d="M14 36v20h36V36M32 26v30" />
            <path d="M32 26c-4-8-14-12-14-5 0 4 7 5 14 5zM32 26c4-8 14-12 14-5 0 4-7 5-14 5z" />
          </svg></Animado></div>
          <Titulo sub={personas > 1 ? 'Para acompañarnos les pedimos que abonen el valor de su tarjeta' : 'Para acompañarnos te pedimos que abones el valor de tu tarjeta'}>Tarjeta</Titulo>
          <div className="pago reveal">
            <p className="pago-fila valor">
              <small>Valor por persona</small>
              {BODA.tarjeta.valor}
              <span className="pago-ninos">{BODA.tarjeta.ninos}</span>
            </p>
            <p className="pago-fila">
              <small>Alias</small>
              <strong>{BODA.tarjeta.alias}</strong>
            </p>
            <button className="btn" onClick={copiarAlias}>
              {copiado ? '¡Copiado! ✓' : 'Copiar alias'}
            </button>
            <p className="pago-plazo">
              {personas > 1
                ? `Si la abonan antes del ${BODA.tarjeta.valorHasta}, mantienen este valor; después tiene un recargo. Igual, pueden hacerlo con tranquilidad hasta el ${BODA.tarjeta.plazo}.`
                : `Si la abonás antes del ${BODA.tarjeta.valorHasta}, mantenés este valor; después tiene un recargo. Igual, podés hacerlo con tranquilidad hasta el ${BODA.tarjeta.plazo}.`}
            </p>
          </div>
        </Bloque>

        {/* FORMULARIO DE CONFIRMACIÓN */}
        <section className="seccion" id="confirmar">
          <Titulo sub={personas > 1 ? 'Confírmennos su asistencia, ¡nos ayuda muchísimo con la organización!' : 'Confirmanos tu asistencia, ¡nos ayuda muchísimo con la organización!'}>{personas > 1 ? '¿Nos acompañan?' : '¿Nos acompañás?'}</Titulo>
          <div className="reveal">
            <Confirmacion invitado={invitado} personas={personas} />
          </div>
        </section>

        {/* CIERRE */}
        <footer className="cierre">
          <Guirnalda />
          <div className="cierre-centro">
            <p className="subtitulo-oro">¡Te esperamos!</p>
            <Nombres chico />
            <p className="cierre-fecha">03 · 04 · 2027</p>
          </div>
          <p className="firma">Hecho con amor · <a href="https://www.cubocode.com.ar" target="_blank" rel="noopener noreferrer">Cubo</a></p>
        </footer>
      </main>
    </>
  );
}
