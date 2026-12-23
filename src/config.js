// ─────────────────────────────────────────────────────────────
//  Datos de la invitación. Todo lo editable está acá.
//  (Esto es público: NO poner contraseñas ni claves.)
// ─────────────────────────────────────────────────────────────

export const BODA = {
  novios: 'Estefi & Alejandro',
  novia: 'Estefi',
  novio: 'Alejandro',

  // Fecha y hora de la ceremonia (hora de Argentina, -03:00)
  fecha: '2027-04-03T17:00:00-03:00',
  fechaTexto: 'Sábado 3 de abril de 2027',

  ceremonia: {
    titulo: 'Ceremonia religiosa',
    lugar: 'Iglesia Nuestra Señora del Rosario',
    ciudad: 'Monteros, Tucumán',
    hora: '17:00 hs',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Iglesia+Nuestra+Se%C3%B1ora+del+Rosario+Monteros+Tucum%C3%A1n',
  },

  fiesta: {
    titulo: 'Civil y fiesta',
    lugar: 'Finca Helvecia',
    ciudad: 'Simoca',
    hora: 'Civil 18:30 hs · luego, la fiesta',
    mapa: 'https://maps.app.goo.gl/fgVTUMecXkaVkXQBA',
  },

  tarjeta: {
    valor: '$80.000',
    ninos: 'Niños menores de 5 años no pagan. De 6 a 11 años pagan la mitad ($40.000).',
    valorHasta: '15 de febrero', // después de esta fecha el valor tiene recargo
    plazo: '10 de marzo de 2027',
    alias: 'aleyestefi.boda',
  },

  // Galería: copiá las fotos a public/fotos/ y escribí sus nombres acá.
  // Ej: ['fotos/1.jpg', 'fotos/2.jpg']. Sin fotos, la galería no se muestra.
  fotos: ['fotos/1.webp', 'fotos/3.webp', 'fotos/2.webp'],

  // WhatsApp para confirmar asistencia: código de país (549) + número, sin "+".
  // Aparece un botón por cada uno.
  whatsapp: [
    { nombre: 'Estefi', numero: '5493863416182' },
    { nombre: 'Alejandro', numero: '5493863510790' },
  ],
};
