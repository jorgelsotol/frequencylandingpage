# Frecuency · sistema de diseño

Frecuency es el analista de datos externo para PyMEs de México y Latinoamérica. Conectamos los sistemas del negocio, ordenamos sus números y se los explicamos en español simple.

Este sistema es la fuente única para construir cualquier pantalla, documento o pieza de Frecuency: el sitio, el app, el reporte semanal, los correos, WhatsApp, las presentaciones y las redes. Si algo no está aquí, todavía no es regla.

## Cómo usar este sistema

1. Arma todo primero con los tokens y componentes de aquí. Las pantallas usan roles (`tinta`, `frecuencia`, `papel`), nunca hex sueltos.
2. Antes de crear una pieza nueva, revisa si es una variante de una que ya existe.
3. Lee la sección del contexto en el que trabajas: app, reporte, plantillas o presentaciones.
4. Si falta algo, sigue la sección Gobernanza para agregarlo.

Las cifras que aparecen en los ejemplos son datos de ejemplo de un negocio ficticio, Cierres Funky. Sobre Frecuency no se publica ninguna cifra sin dato real.

## Principios

Cuando dos opciones de diseño son válidas, gana la que cumple mejor con estas cuatro frases.

1. **Señal sobre ruido.** Si algo no ayuda a entender el dato, se quita. Un solo acento y un solo gesto por pantalla.
2. **Solo damos hechos.** Decimos lo que comprobamos. Si dos cosas pasan juntas, lo decimos así, sin inventar la causa. No hay nivel de hipótesis.
3. **En tu idioma.** Español de México, de tú, con las palabras de un dueño de negocio.
4. **El dato primero.** Lo primero que ves es la cifra o lo que pasó. La explicación va después.

## Niveles de certeza

La pieza más propia de Frecuency. Todo dato o hallazgo lleva uno de estos dos niveles, con punto de color y etiqueta, nunca el color solo.

| Nivel | Punto | Qué dice | Ejemplo |
|---|---|---|---|
| Hecho comprobado | `estable` | Dato medido. Lo que ves pasó. | "Tus ventas subieron 12% esta semana." |
| Asociación | `frecuencia` | Dos cosas pasaron juntas. Nunca decimos "porque". | "El alza coincidió con la quincena." |

## Color

Una paleta clara: fondo `papel`, texto `tinta` y un solo acento azul, `frecuencia`. Los semánticos solo comunican estado.

- `frecuencia` es el único acento: botón primario, enlaces, dato clave, foco y línea principal de gráficas.
- Texto principal en `tinta`, secundario en `grafito`. Nunca negro puro.
- `estable`, `pulso` y `ambar` dicen estado. Como texto se usan sus tonos `-texto`, que pasan 4.5:1.
- Los tintes (`cielo`, `menta`, `durazno`, `ambar-tinte`) son fondos de alerta y etiqueta. Solo en claro.
- Cada color tiene escala de 50 a 900; el color con nombre es el paso 600.
- La cuadrícula de 24 px es parte de la marca. Su intensidad depende del contexto: `cuadricula-alta`, `-media` o `-baja`.
- Sobre la banda de tinta los colores de dato cambian a sus versiones claras: `tinta-linea`, `tinta-fuera`, `tinta-rango`, `tinta-suave`.

Pares que fallan y su remedio: `estable` sobre `menta` (4.2:1, usar `estable-texto`), `pulso` sobre `durazno` (4.0:1, usar `pulso-texto`), `ambar` sobre `papel` (2.1:1, usar `ambar-texto`).

El tema oscuro existe solo en el app. Detalle en la sección Modo oscuro.

## Tipografía

Dos familias, cada una con un solo trabajo. Las dos son de Google Fonts.

- **Newsreader 500** para titulares, cifras grandes y citas, desde 34 px. Respaldo: Georgia.
- **Schibsted Grotesk** para todo lo demás: texto, botones, campos, tablas, títulos chicos, etiquetas y ejes. Pesos 400, 500 y 700. Respaldo: Arial.

Reglas:

- Solo los 10 estilos de la escala de pantalla. Nada fuera de ella.
- Títulos y botones en tipo oración: solo la primera palabra con mayúscula.
- Mayúsculas solo en `etiqueta-caps` de 11 px, en una línea, con tracking 0.08em.
- El punto final en color `pulso` solo va en el logo y en el H1 del hero.
- Cifras de KPI en Newsreader. Cifras en columnas con números tabulares.
- Cursiva solo en citas y pies de figura.
- Interlineado 1.5 en interfaz y 1.6 en lectura larga.
- Sin 600: en Schibsted se confunde con 700. Sin una tercera familia.

Las presentaciones tienen su propia escala de siete estilos para 1920 × 1080 (sección Presentaciones).

## Espacio y retícula

- Base de 4 px: `s-4` a `s-64`. Nunca más de 64 entre secciones.
- Contenido de 1120 px. Márgenes de 20 px en móvil, 40 en tableta y 80 en escritorio.
- 12 columnas en escritorio, 2 en tableta y 1 en móvil. Quiebres en 640 y 1024.
- Bloques de texto de 672 px como máximo. Formularios de 448 a 576 px.
- Controles en tres tamaños compartidos: 36, 44 y 48 px. 44 es el mínimo táctil.

## Forma

Hojas de papel, no burbujas. Bordes antes que sombras.

- Papel con cuadrícula es el suelo. La hoja blanca (`blanco`, `r-md`, borde, sin sombra) es lo que se apoya encima.
- Botones, campos y chips con `r-sm` (6). Modales con `r-lg` (12).
- Solo dos sombras: `sombra-corta` para menús y avisos, `sombra-ventana` para modales.
- Vidrio (blanco al 85% con `sombra-ventana`) solo para lo que flota sobre otro contenido.

## Logo

Ondas de frecuencia: tres arcos de un cuarto de círculo (radio 6, 11 y 16 sobre una cuadrícula de 24, trazo de 2.2 con puntas redondas) salen del punto rojo hacia arriba y a la derecha, junto a la palabra **frecuency** en Schibsted bold minúsculas con punto final rojo.

- Arcos en `frecuencia`, punto en `pulso`, palabra en `tinta`. Sobre tinta: arcos `tinta-linea`, punto `tinta-fuera`, palabra `papel`.
- Sin cuadro de color detrás, salvo en el ícono de app.
- Tamaño mínimo: 96 px de ancho. Debajo de 24 px el símbolo va con dos arcos, como en el favicon.
- Área de respeto: la mitad del alto del símbolo.
- No se rota, no se estira, no lleva sombra ni degradado, no se cambia el color del punto. Los arcos no se usan solos como adorno ni como ícono de wifi o de sonido.

Archivos en el grupo de recursos Logos.

## Iconografía

Set propio de trazo técnico, dibujado para Frecuency. Archivos en el grupo Iconos.

- Cuadrícula de 24 con 2 px de margen. Trazo de 1.5 px.
- Puntas rectas y esquinas en ángulo. Solo líneas a 0, 45 y 90 grados. Nada de curvas salvo el indicador de carga.
- 16 px dentro de botones y texto, 20 en navegación y paneles, 24 en estados vacíos.
- El ícono hereda el color del texto: tinta o grafito. Blanco dentro del botón principal.
- Sin fondos de color detrás, sin relleno y sin emojis. Para respuestas de IA se usa la línea de señal, nunca una chispa.

## Imagen

Sin fotos: ni de personas, ni de locales, ni de bancos de imágenes. Lo visual de Frecuency es su propio trabajo.

- Ilustración de línea técnica, con el mismo trazo de 1.5 px de los íconos, en tinta. El dato en azul y el punto rojo una sola vez.
- Pantallas de nuestras herramientas (chat, gráficas, tablas, reporte), planas, sobre la cuadrícula, sin marco de dispositivo y con datos de ejemplo marcados.
- En el app no hay ilustraciones, salvo en estados vacíos y vistas de error.

## Secciones

- **Voz y tono**: cómo escribe la marca.
- **Hoja de señal**: cuánta marca va en cada contexto.
- **Reglas**: composición, densidad, responsivo, accesibilidad y movimiento.
- **Gráficas**: el catálogo cerrado de once tipos.
- **App**: navegación, chat, dashboards y vistas de error.
- **Modo oscuro**: tokens y cuándo se activa.
- **Reporte semanal**, **Plantillas** y **Presentaciones**.
- **Gobernanza**: nombres, lo que no se hace, cómo agregar algo y el texto para Stitch.
