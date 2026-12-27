# Frecuency · frecuency.ai

Landing de Frecuency, el analista de datos externo para PyMEs de México y Latinoamérica.

## Sistema de diseño

Todo lo que se diseñe o se escriba para Frecuency sigue el sistema de diseño. Antes de tocar diseño, copy, colores, tipografía, íconos o el logo, lee `design-system/README.md` y la sección que aplique.

- Fuente oficial: el artifact "Frecuency · sistema de diseño", https://claude.ai/artifact/QzPw8X7QmeEhxK61BLi4JM. Si la sesión tiene la herramienta Artifact, léelo de ahí; manda sobre la copia local.
- Copia local en `design-system/`: `README.md`, `secciones/01` a `10`, `tokens.json`, `componentes/` (guía y vista previa de cada uno, más `bundle.css`) y `assets/` (8 logos y 26 íconos en SVG).
- Las variables CSS listas para usar están al final de `design-system/secciones/10-gobernanza.md`.
- Cuando el sistema cambie en el artifact, vuelve a copiarlo a `design-system/` en un commit aparte.

### Lo que no se rompe

- Color por rol, nunca hex sueltos. Fondo `papel` #FBF7F2, texto `tinta` #23205F, secundario `grafito` #5A564F, tarjetas `blanco`. Un solo acento: `frecuencia` #2349C9 (hover #1B3AA6). Sin negro puro.
- Estados: `estable` #177E63, `pulso` #D73220, `ambar` #DFA032. Como texto chico, sus tonos `-texto`. Violeta nunca es acento.
- Tipografía: Newsreader 500 para titulares, cifras grandes y citas desde 34 px. Schibsted Grotesk 400, 500 y 700 para todo lo demás. Sin peso 600, sin tercera familia. Solo los 10 tamaños de la escala: 52, 46, 34, 18, 17, 16, 14, 13, 12 y 11.
- Títulos y botones en tipo oración. Mayúsculas solo en la etiqueta de 11 px con tracking 0.08em.
- Forma: hojas de papel, no burbujas. Radios 6 (botones, campos, chips), 8 (tarjetas) y 12 (modales). Bordes antes que sombras; solo `sombra-corta` y `sombra-ventana`.
- Espacio en base 4, de 4 a 64. Contenido de 1120 px. Quiebres en 640 y 1024. Objetivos táctiles de 44 px.
- Niveles de certeza: solo dos, Hecho comprobado (punto `estable`) y Asociación (punto `frecuencia`). No hay hipótesis. Siempre punto más etiqueta.
- El punto rojo final va solo en el logo y en el H1 del hero. El círculo rojo a mano, uno por pieza y nunca en el app.
- Sin degradados de fondo, brillos, emojis, fotos ni tarjetas con borde de color a la izquierda.
- Íconos: solo el set propio de `design-system/assets/Iconos`, con trazo en `currentColor`.
- La landing es intensidad de escaparate: `cuadricula-alta`, una línea de señal grande y sin modo oscuro (usa bandas de tinta).

## Cómo escribir

Aplica a copy del sitio y a respuestas al usuario. Detalle en `design-system/secciones/01-voz-y-tono.md`.

- De tú, español de México. Lo importante primero. Frases cortas, una idea por frase.
- Solo hechos. Sin cifras inventadas sobre la empresa; los ejemplos se marcan como datos de ejemplo.
- Sin rayas largas, emojis ni signos de exclamación. Pocas negritas y pocas viñetas.
- Palabras vetadas: sumergirte, sumérgete, trinchera, potenciar, empoderar, desbloquear, impulsar, robusto, potente, innovador, disruptivo, integral, holístico, sin fisuras, revolucionario, de vanguardia.
- Frases vetadas: "en un mundo donde", "no se trata solo de", "ya sea que", "cabe destacar", "es importante mencionar".
- Sin introducciones de relleno ni cierres tipo "en resumen".

## Cómo trabajamos

- Los cambios de diseño se muestran primero en un artifact. Se aplican al sitio solo cuando el usuario lo aprueba.
- Rama de trabajo: `claude/frecuency-visual-redesign-fzi0wh`. Producción: `claude/friendly-mccarthy-2vpzsp` (rama por defecto). Se publica con PR a producción.
- Hosting: Cloudflare Pages, sin paso de build. Publica la raíz del repo tal cual, por eso `functions/design-system/` y `functions/CLAUDE.md.js` responden 404 para no exponer estos archivos.
- Formulario: `functions/api/diagnostico.js` manda el evento `diagnostico_solicitado` a Loops. Necesita el secreto `LOOPS_API_KEY` en Cloudflare (Production).
- La portada, `index.html`, es el sitio para médicos. El sitio para PyMEs está en `pymes.html`, con `noindex` y sin enlaces. `_redirects` manda `/medicos` a la portada.
- `pitch.html` es la página de venta para médicos, en `/pitch`, con `noindex` y sin enlaces.
- `404.html` hace que las rutas inexistentes den 404 real. `aviso-de-privacidad.html` se sirve en `/aviso-de-privacidad`. `sitemap.xml` y `robots.txt` usan https://frecuency.ai.
- Prueba local: `npx wrangler pages dev .`
