/* Textos que se descubren palabra por palabra al entrar en pantalla: primero una pastilla
   sólida, que luego se funde y deja ver la palabra (animación en styles.css).
   Al terminar, cada texto vuelve a su forma original. Con movimiento reducido no se activa. */

document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const TEXTOS = 'main h2, main h3, main p:not(.error), main dt, main dd, main figcaption, main label, main .preguntas a, .pie p';
  const SIN_ANIMAR = 'select, textarea, svg, .boton';
  const PASO = 45, OLA = 900;  // ms entre palabras, y máximo que tarda en partir la última

  const partir = (bloque) => {
    const nodos = document.createTreeWalker(bloque, NodeFilter.SHOW_TEXT);
    const textos = [];
    while (nodos.nextNode()) {
      const nodo = nodos.currentNode;
      if (nodo.data.trim() && !nodo.parentElement.closest(SIN_ANIMAR)) textos.push(nodo);
    }
    return textos.map((original) => {
      const frase = crear('span', 'frase');
      frase.style.setProperty('--pastilla', bloque.tagName === 'H2' ? 'var(--naranja)' : getComputedStyle(original.parentElement).color);
      original.data.split(/(\s+)/).forEach((trozo) => {
        frase.append(trozo.trim() ? crear('span', 'termino', trozo) : trozo);
      });
      original.replaceWith(frase);
      return { frase, original };
    });
  };

  const leer = (bloque, frases) => {
    const terminos = frases.flatMap(({ frase }) => [...frase.querySelectorAll('.termino')]);
    if (!terminos.length) return;
    const espera = bloque.closest('#inicio') ? 1100 : 0;  // la portada deja formarse el título
    const paso = Math.min(PASO, OLA / terminos.length);
    terminos.forEach((t, i) => t.style.setProperty('--demora', `${Math.round(espera + i * paso)}ms`));
    frases.forEach(({ frase }) => frase.classList.add('leer'));
    terminos.at(-1).addEventListener('animationend', (e) => {
      if (!e.pseudoElement) frases.forEach(({ frase, original }) => frase.replaceWith(original));
    });
  };

  const pendientes = new Map();
  const observador = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
      observador.unobserve(target);
      leer(target, pendientes.get(target));
      pendientes.delete(target);
    });
  }, { rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(TEXTOS).forEach((bloque) => {
    pendientes.set(bloque, partir(bloque));
  });
  portadaVisible.then(() => pendientes.forEach((_, bloque) => observador.observe(bloque)));
});
