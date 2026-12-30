/* Título de la portada: cada letra gira en su columna, como un tragamonedas,
   y frena a destiempo hasta formar el nombre del estudio (NOMBRE en config.js).
   Con movimiento reducido el nombre aparece fijo. */

document.addEventListener('DOMContentLoaded', async () => {
  const titulo = document.getElementById('titulo');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const nombre = titulo.textContent.trim();
  const JUNTAS = ['AV', 'VA', 'AT', 'TA', 'AY', 'YA'];  // pares que se acercan, como en el texto normal
  let n = 0;

  const palabras = nombre.toUpperCase().split(/\s+/).map((palabra) => {
    const linea = crear('span', 'palabra');
    [...palabra].forEach((letra, i) => {
      const ventana = crear('span', 'ventana');
      if (JUNTAS.includes(palabra[i - 1] + letra)) ventana.classList.add('junta');
      const vueltas = 9 + (n * 7) % 12;  // de 9 a 20, distinto en letras vecinas
      const columna = crear('span', 'columna');
      for (let v = 0; v <= vueltas; v++) columna.append(crear('span', '', letra));
      columna.style.setProperty('--vueltas', vueltas);
      columna.style.animationDuration = `${1.5 + vueltas * 0.06}s`;
      ventana.append(columna);
      linea.append(ventana);
      n++;
    });
    return linea;
  });

  // Los lectores de pantalla leen el nombre una sola vez, no cada letra repetida
  titulo.setAttribute('aria-label', nombre);
  palabras.forEach((p) => p.setAttribute('aria-hidden', 'true'));
  titulo.replaceChildren(...palabras);

  await Promise.all([document.fonts.ready, portadaVisible]);
  titulo.classList.add('girar');
});
