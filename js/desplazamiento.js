/* Forma de desplazarse: rueda con inercia, portada más lenta que el resto
   y marcos que se cierran al cruzar la pantalla. Los estilos leen --retraso y --marco.
   Con movimiento reducido no se activa nada. */

document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---------- Portada y marcos ----------
  const portada = document.getElementById('inicio');
  const marcos = [...document.querySelectorAll('[data-marco]')];
  const limitar = (n) => Math.min(1, Math.max(0, n));

  const pintar = () => {
    const alto = innerHeight;
    const salida = limitar(scrollY / portada.offsetHeight);
    portada.style.setProperty('--retraso', `${(salida * portada.offsetHeight * 0.3).toFixed(1)}px`);
    marcos.forEach((marco) => {
      // El centro no cambia con la escala, así que sirve para medir el recorrido
      const caja = marco.getBoundingClientRect();
      const mitad = marco.offsetHeight / 2;
      const recorrido = limitar((alto + mitad - (caja.top + caja.height / 2)) / (alto + mitad * 2));
      const minimo = Math.max(Number(marco.dataset.marco), innerWidth < 600 ? 0.85 : 0);
      marco.parentElement.style.setProperty('--marco', (1 - recorrido * (1 - minimo)).toFixed(4));
    });
  };
  let pendiente = false;
  const pedirPintado = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; pintar(); });
  };
  addEventListener('scroll', pedirPintado, { passive: true });
  addEventListener('resize', pedirPintado);
  pintar();

  // ---------- Inercia de la rueda ----------
  const SUAVIDAD = 7;  // más bajo: frena más lento
  let cuadro = 0, actual = 0, destino = 0, antes = 0;
  const detener = () => { cancelAnimationFrame(cuadro); cuadro = 0; };

  const avanzar = (ahora) => {
    // Si algo más movió la página (teclado, barra, enlace), se le cede el control
    if (Math.abs(scrollY - actual) > 2) return detener();
    // El primer cuadro puede traer una hora anterior al evento de la rueda: se cuenta como uno normal
    const paso = antes ? Math.min(ahora - antes, 50) : 16;
    actual += (destino - actual) * (1 - Math.exp(-SUAVIDAD * paso / 1000));
    antes = ahora;
    const listo = Math.abs(destino - actual) < 0.5;
    if (listo) actual = destino;
    scrollTo({ top: actual, behavior: 'instant' });
    cuadro = listo ? 0 : requestAnimationFrame(avanzar);
  };

  addEventListener('wheel', (e) => {
    // Zoom, desplazamiento horizontal, foto ampliada y textos largos siguen como siempre
    if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const campo = e.target.closest('textarea');
    if (document.querySelector('dialog[open]') || (campo && campo.scrollHeight > campo.clientHeight)) return;
    e.preventDefault();
    if (!cuadro) {
      actual = destino = scrollY;
      antes = 0;
      cuadro = requestAnimationFrame(avanzar);
    }
    const unidad = [1, 33, innerHeight][e.deltaMode];
    const fin = document.documentElement.scrollHeight - innerHeight;
    destino = Math.min(fin, Math.max(0, destino + e.deltaY * unidad));
  }, { passive: false });
  addEventListener('pointerdown', detener);
  addEventListener('keydown', detener);
});
