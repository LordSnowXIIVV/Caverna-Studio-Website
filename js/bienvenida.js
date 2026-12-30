/* Bienvenida: el texto entra y sale palabra por palabra y la pantalla se abre en escalera.
   La animación completa vive en styles.css; aquí solo se avisa cuándo empieza a abrirse
   (para que la portada parta en ese momento) y se permite saltarla con cualquier gesto. */

const portadaVisible = new Promise((avisar) => {
  const cortina = document.getElementById('bienvenida');
  const retiro = cortina?.getAnimations()[0];
  if (!retiro) {  // con movimiento reducido no se muestra
    cortina?.remove();
    avisar();
    return;
  }

  const escalon = cortina.querySelector('i');
  const APERTURA = parseFloat(getComputedStyle(escalon, '::before').animationDelay) * 1000;
  const GESTOS = ['pointerdown', 'wheel', 'touchmove', 'keydown'];

  const saltar = (e) => {
    if (e.type === 'wheel' || e.type === 'touchmove') {
      e.preventDefault();  // que la página no se mueva detrás de la cortina
      e.stopImmediatePropagation();
    }
    cortina.getAnimations({ subtree: true }).forEach((a) => {
      if (a.currentTime < APERTURA) a.currentTime = APERTURA;
    });
  };
  GESTOS.forEach((g) => addEventListener(g, saltar, { capture: true, passive: false }));

  cortina.addEventListener('animationstart', (e) => { if (e.animationName === 'escalera') avisar(); });
  if (retiro.currentTime >= APERTURA) avisar();
  retiro.finished.then(() => {
    avisar();
    cortina.remove();
    GESTOS.forEach((g) => removeEventListener(g, saltar, { capture: true }));
  });
});
