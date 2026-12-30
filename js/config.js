/* =====================================================
   DATOS DEL ESTUDIO: este es el único archivo que hay que editar.
   Lo que quede vacío ('') aparece como "por confirmar" y se lista en la
   franja de borrador. Al completar todo, la franja desaparece sola.
   ===================================================== */

const ESTUDIO = {
  NOMBRE: 'Caverna Studio',   // nombre de la sala o estudio

  // Número de WhatsApp Business con código de país, solo dígitos. Ej: '56912345678'
  WHATSAPP: '56952191104',

  DIRECCION: 'Julio Covarrubias 10182',
  COMUNA: 'El Bosque',        // se usa también para ubicar el mapa
  REFERENCIA: '',             // opcional: metro cercano, estacionamiento, timbre...
  HORARIO: '10:00 a 00:00, según disponibilidad de agenda',
  HORA_APERTURA: '10:00',     // el formulario no acepta horas anteriores
  INSTAGRAM: '',              // opcional: URL completa

  // Opciones del formulario. Para sumar otra (ej: 'Mezcla'), agrega una línea.
  SERVICIOS: ['Grabación', 'Ensayo'],

  // Equipos de la sala (ficha técnica por completar con marcas y modelos)
  EQUIPOS: [
    { grupo: 'Batería', detalle: 'Shellpack con caja, atriles y pedal. Trae tus platos.' },
    { grupo: 'Bajo', detalle: 'Equipo Hartke tipo stack' },
    { grupo: 'Guitarra', detalle: "Fender '65 Twin Reverb, combo a tubos de 85 W\nOrange Crush Pro 120 (CR120C), combo de 120 W" },
    { grupo: 'Voces en ensayo', detalle: 'Consola de 7 a 8 canales y micrófonos para 3 o 4 voces' },
    { grupo: 'Mesa digital', detalle: '32 canales y 16 buses' },
    { grupo: 'Micrófonos de grabación', detalle: 'Para batería y amplificadores' }
  ],

  // Fotos: guarda las reales en img/, cambia la ruta y borra "referencial: true".
  // Mientras esté esa marca, la página avisa que es una imagen referencial.
  FOTOS: [
    { archivo: 'img/referencia-sala.svg', texto: 'La sala', referencial: true },
    { archivo: 'img/referencia-grabacion.svg', texto: 'Mesa digital de 32 canales', referencial: true },
    { archivo: 'img/referencia-bateria.svg', texto: 'Batería con microfonía de grabación', referencial: true },
    { archivo: 'img/referencia-amplificadores.svg', texto: 'Amplificadores de bajo y guitarra', referencial: true }
  ],
  // Bandas con las que ha trabajado Mauricio. "imagen" es cuadrada: para usar el logo o la foto
  // real, guárdala en img/ y cambia la ruta. Para sumar otra banda, copia un bloque completo.
  BANDAS: [
    {
      nombre: 'Mala Resaca', imagen: 'img/banda-mala-resaca.webp',
      enlace: 'https://www.instagram.com/malaresaca/'
    },
    {
      nombre: 'Piggy', imagen: 'img/banda-piggy.webp',
      enlace: 'https://www.instagram.com/piggy.gore/'
    },
    {
      nombre: 'Incorporeo', imagen: 'img/banda-incorporeo.webp',
      enlace: 'https://www.instagram.com/incorporeo.band/'
    },
    {
      nombre: 'Ají Shileno', imagen: 'img/banda-aji-shileno.webp',
      enlace: 'https://www.instagram.com/ajishileno/'
    },
    {
      nombre: 'Zapatillas Social Blues', imagen: 'img/banda-zapatillas-social-blues.webp',
      enlace: 'https://www.instagram.com/zapatillassocialblues/'
    },
    {
      nombre: 'Sfumato', imagen: 'img/banda-sfumato.webp',
      enlace: 'https://www.instagram.com/sfumato.banda/'
    }
  ],
  FOTO_MAURICIO: 'img/mauricio-retrato.webp'  // vertical, 4:5 (vacío: se muestra una ilustración)
};
