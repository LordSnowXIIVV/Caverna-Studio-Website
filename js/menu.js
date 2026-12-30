/* Menú de celular: cajón lateral. Es un <dialog>, así que el foco queda adentro
   y Escape lo cierra. Las animaciones están en styles.css. */

document.addEventListener('DOMContentLoaded', () => {
  const cajon = document.getElementById('cajon');
  let cierre = 0;

  const abrir = () => {
    clearTimeout(cierre);
    if (!cajon.open) cajon.showModal();
    cajon.getBoundingClientRect();  // fija el punto de partida para que la entrada se anime
    cajon.classList.add('abierto');
  };
  const cerrar = () => {
    cajon.classList.remove('abierto');
    clearTimeout(cierre);
    cierre = setTimeout(() => cajon.close(), 300);  // lo que dura la salida en el CSS
  };

  document.getElementById('btnMenu').addEventListener('click', abrir);
  document.getElementById('cerrarMenu').addEventListener('click', cerrar);
  cajon.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  cajon.addEventListener('click', (e) => {
    // Un clic en el propio dialog, fuera de su caja, es un clic en el fondo
    const fuera = e.target === cajon && e.clientX < cajon.getBoundingClientRect().left;
    if (fuera || e.target.closest('a')) cerrar();
  });
  matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches && cajon.open) cerrar(); });
});
