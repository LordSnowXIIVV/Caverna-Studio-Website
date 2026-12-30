# Caverna Studio

Sitio web de **Caverna Studio**, estudio de grabación y sala de ensayo en El Bosque, Santiago de Chile. Presenta la sala, los equipos y al ingeniero a cargo, y permite pedir una hora por WhatsApp.

![Portada de Caverna Studio en escritorio](docs/captura-escritorio.png)

| Instalaciones | Celular |
|---|---|
| ![Sección de instalaciones](docs/captura-instalaciones.png) | <img src="docs/captura-celular.png" alt="Portada en celular" width="240"> |

## Autoría

**Jose Snow** · [github.com/LordSnowXIIVV](https://github.com/LordSnowXIIVV)

- **Rol:** diseño y desarrollo web. Definí el objetivo, las secciones y los requerimientos del sitio, a partir de la estructura de mi sitio para [Mala Resaca](https://malaresaca.vercel.app).
- **Asistencia de IA:** código e ilustraciones desarrollados con [Claude Code](https://claude.com/claude-code), bajo mi dirección.

## Tecnologías

HTML, CSS y JavaScript puros, sin frameworks ni proceso de build. Tipografías de Google Fonts, mapa de Google Maps y enlaces de WhatsApp (`wa.me`).

## Características

- Formulario que valida los datos y arma el mensaje de WhatsApp con vista previa en vivo.
- Portada con una sesión multipista animada, dibujada en SVG con JavaScript.
- Todo el contenido editable en un solo archivo, `js/config.js`.
- Diseño adaptable a celular, y animaciones que respetan la preferencia de movimiento reducido.

## Estructura

```
index.html   página
css/         paleta.css (colores) y styles.css
js/          config.js (datos), contenido.js, whatsapp.js, pistas.js, galeria.js
img/         ilustraciones referenciales
docs/        capturas de este README
```

## Uso

Abre `index.html` en el navegador; no requiere instalación. Los datos, equipos y fotos se cambian en `js/config.js`. Si falta un dato obligatorio, una franja amarilla lo avisa.

Las imágenes `img/referencia-*.svg` son ilustraciones, a la espera de las fotos reales del estudio.

## Mensajes para WhatsApp Business

La página abre WhatsApp con el mensaje escrito y la persona lo envía. Las respuestas automáticas se configuran en la app **WhatsApp Business**, en *Herramientas para la empresa*. La página no revisa disponibilidad: el estudio confirma cada hora.

### Mensaje de bienvenida

> ¡Hola! Gracias por escribir a Caverna Studio. Si quieres agendar, cuéntanos si es para grabación o ensayo, qué día, a qué hora y por cuánto tiempo. Si ya nos enviaste esos datos desde la página, revisamos la disponibilidad y te confirmamos por aquí.

### Mensaje de ausencia

> ¡Hola! Ahora no podemos responder, posiblemente estamos en plena sesión. Déjanos tu consulta o el día y la hora que buscas, y te respondemos apenas terminemos.

### Respuestas rápidas

| Atajo | Mensaje |
|---|---|
| `/confirmar` | Tu hora está confirmada: [día], de [inicio] a [término], para [grabación/ensayo]. Estamos en Julio Covarrubias 10182, El Bosque. |
| `/ocupado` | Ese horario ya está tomado. Tenemos disponible [opción 1] o [opción 2]. ¿Te acomoda alguno? |
| `/valores` | Valores por hora: grabación $[valor], ensayo $[valor]. |
| `/cotizar` | Para cotizar tu grabación necesitamos saber: cuántas canciones son, cuántos músicos y si tienes maqueta o referencias. |
| `/visita` | Puedes venir a conocer el estudio el [día] a las [hora]. Estamos en Julio Covarrubias 10182, El Bosque. |
