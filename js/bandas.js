/* Bandas: al pasar por una miniatura, esta crece y el nombre gigante cambia letra por letra,
   mientras el fondo pasa de oscuro a la foto de esa banda, grande y difuminada.
   Al salir vuelve el nombre del estudio. La miniatura abre el Instagram de la banda; al tacto,
   el primer toque muestra el nombre y el segundo abre el enlace. */

document.addEventListener('DOMContentLoaded', () => {
  const { BANDAS, NOMBRE } = ESTUDIO;
  if (!BANDAS?.length) return;

  const lista = document.getElementById('bandasLista');
  const nombre = document.getElementById('bandasNombre');
  const cursor = document.getElementById('bandasCursor');
  const fondo = document.getElementById('bandasFondo');
  let elegida = null;

  // ---------- Nombre gigante ----------
  const lapiz = document.createElement('canvas').getContext('2d');
  const FUENTE = '100px "28 Days Later"';
  const MARCAS = { '\u0301': '´', '\u0303': '˜', '\u0308': '¨' };  // tildes que la fuente no trae
  const sinMarcas = (texto) => texto.normalize('NFD').replace(/[\u0301\u0303\u0308]/g, '');
  const anchoDe = (texto) => lapiz.measureText(sinMarcas(texto).toUpperCase()).width / 100;  // en em

  // Reparte las palabras en renglones de la forma que permita la letra más grande
  const acomodar = (texto) => {
    lapiz.font = FUENTE;
    const palabras = texto.split(' ');
    const { clientWidth: ancho, clientHeight: alto } = nombre;
    let mejor = { letra: 0 };
    for (let cortes = 0; cortes < 2 ** (palabras.length - 1); cortes++) {
      const renglones = [palabras[0]];
      palabras.slice(1).forEach((p, i) => {
        if (cortes & (1 << i)) renglones.push(p);
        else renglones[renglones.length - 1] += ` ${p}`;
      });
      const letra = Math.min(alto / renglones.length, (ancho * 0.98) / Math.max(...renglones.map(anchoDe)));
      if (letra > mejor.letra) mejor = { letra, renglones };
    }
    return mejor;
  };

  const escribir = (texto, inicial) => {
    nombre.querySelectorAll(':scope > .sale').forEach((el) => el.remove());
    const anterior = nombre.firstElementChild;
    if (anterior) {
      anterior.classList.add('sale');
      setTimeout(() => anterior.remove(), 260);
    }
    const { letra, renglones } = acomodar(texto);
    const capa = crear('div', inicial ? 'inicial' : '');
    capa.style.fontSize = `${letra}px`;
    let i = 0;
    renglones.forEach((r) => {
      const renglon = crear('span', 'renglon');
      [...r].forEach((l) => {
        const span = crear('span', '', sinMarcas(l));
        const marca = MARCAS[l.normalize('NFD')[1]];
        if (marca) span.dataset.marca = marca;
        span.style.setProperty('--demora', `${i++ * 22}ms`);
        renglon.append(span);
      });
      capa.append(renglon);
    });
    nombre.append(capa);
  };

  // ---------- Elegir una banda ----------
  let espera;
  const mostrarFondo = (banda) => [...fondo.children].forEach((img, i) => {
    img.classList.toggle('visible', BANDAS[i] === banda);
  });
  const elegir = (banda, enlace) => {
    clearTimeout(espera);
    if (elegida === banda) return;
    elegida = banda;
    lista.querySelectorAll('.activa').forEach((a) => a.classList.remove('activa'));
    enlace.classList.add('activa');
    escribir(banda.nombre);
    mostrarFondo(banda);
  };
  // Con una pausa mínima, para no pasar por el nombre del estudio al ir de una banda a otra
  const soltar = () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      if (!elegida) return;
      elegida = null;
      lista.querySelector('.activa').classList.remove('activa');
      escribir(NOMBRE, true);
      mostrarFondo(null);
    }, 90);
  };

  BANDAS.forEach((banda) => {
    const li = crear('li');
    const a = crear('a');
    a.href = banda.enlace;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `${banda.nombre}, Instagram`);
    const img = crear('img');
    img.src = banda.imagen;
    img.alt = '';
    a.append(img);
    fondo.append(img.cloneNode());

    let porElegir = false;
    a.addEventListener('pointerdown', (e) => { porElegir = e.pointerType === 'touch' && elegida !== banda; });
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') elegir(banda, a); });
    a.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') soltar(); });
    a.addEventListener('blur', soltar);
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) elegir(banda, a); });
    a.addEventListener('click', (e) => {
      if (porElegir) e.preventDefault();
      porElegir = false;
      elegir(banda, a);
    });
    li.append(a);
    lista.append(li);
  });

  // Al tacto no hay "salir": vuelve al tocar fuera de las miniaturas
  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' && !e.target.closest('.bandas-lista a')) soltar();
  });

  // ---------- Círculo que sigue al mouse ----------
  lista.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    cursor.style.setProperty('--x', `${e.clientX + 34}px`);
    cursor.style.setProperty('--y', `${e.clientY + 40}px`);
    cursor.classList.toggle('visible', Boolean(e.target.closest('a')));
  });
  const ocultar = () => cursor.classList.remove('visible');
  lista.addEventListener('pointerleave', ocultar);
  addEventListener('scroll', ocultar, { passive: true });

  // ---------- Estado inicial ----------
  document.getElementById('bandas').hidden = false;
  const redibujar = () => escribir(elegida ? elegida.nombre : NOMBRE, !elegida);
  document.fonts.load(FUENTE).finally(redibujar);
  let ancho = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === ancho) return;  // en celular, la barra del navegador solo cambia el alto
    ancho = innerWidth;
    redibujar();
  });
});
