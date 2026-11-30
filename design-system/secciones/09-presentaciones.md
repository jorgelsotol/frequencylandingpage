# Presentaciones

Ocho tipos de presentación en tres familias, con una escala de texto, una retícula 16:9, una biblioteca de 14 diapositivas y el orden de cada una. Se arman en Canva y PowerPoint. Siempre en claro.

## Tres familias

Las mismas intensidades de la hoja de señal. La diapositiva es la misma; cambian la cuadrícula, el grosor de la línea y el círculo rojo.

| | Escaparate | Entrega | Interno |
|---|---|---|---|
| Presentaciones | Venta a cliente, webinar de negocio, pitch para programas, cómo funciona el producto | Resultados para el cliente | Explicación de resultados, de una decisión y de un proceso |
| Quién la ve | Quien aún no es cliente | El cliente | El equipo |
| Tono | Cálido, simple, una pizca de humor si cabe | Directo, la cifra primero | Seco y preciso, con responsables y fechas |
| Cuadrícula | `cuadricula-alta` (10%) | `cuadricula-media` (8%) | `cuadricula-baja` (5%) |
| Línea de señal | 5 px | 4 px | 3 px |
| Círculo rojo | Uno en toda la presentación | Uno, en el hallazgo principal | Nunca |
| Banda de tinta | Una vez, para la cifra o la frase principal | Una vez, para la cifra del periodo | No se usa |
| Texto máximo | 30 palabras por diapositiva | 40 palabras | 60 palabras |

## Escala de texto

Siete estilos para 1920 × 1080, en el grupo "Presentaciones" de los tokens de tipografía. Nada baja de 20 px. En PowerPoint, a 13.33 × 7.5 pulgadas, los puntos son la mitad de los píxeles.

| Estilo | px | pt | Familia |
|---|---|---|---|
| `pres-dato` | 160 | 80 | Newsreader 500 |
| `pres-display` | 120 | 60 | Newsreader 500 |
| `pres-titulo` | 64 | 32 | Newsreader 500 |
| `pres-subtitulo` | 36 | 18 | Schibsted 700 |
| `pres-cuerpo` | 32 | 16 | Schibsted 400 |
| `pres-detalle` | 22 | 11 | Schibsted 400 |
| `pres-etiqueta` | 20 | 10 | Schibsted 700, mayúsculas |

## Retícula 16:9

- Margen lateral de 96 px y de 80 arriba y abajo (`pres-margen-x`, `pres-margen-y`).
- 12 columnas con 32 px entre ellas.
- Al pie, en una línea: logo a la izquierda, fuente de los datos y número de página a la derecha.
- El contenido no entra en la franja del pie.

## Biblioteca de diapositivas

| Diapositiva | Se usa en |
|---|---|
| Portada | Todas |
| Sección | Webinars y procesos |
| Agenda | Webinars, procesos y venta |
| Cifra grande | Resultados y pitch (con dato real) |
| Cifra sobre tinta | Una vez por presentación, en escaparate y entrega |
| Texto con gráfica | Resultados y decisiones. Una gráfica del catálogo por diapositiva |
| Tabla | Resultados internos y de cliente. Hasta 6 filas |
| Comparación | Venta y decisiones. Dos columnas como máximo |
| Proceso por pasos | Venta, producto y procesos. De 3 a 5 pasos |
| Decisión | Toma de decisiones: opciones, la recomendada y quién decide |
| Cita | Venta y webinars. Solo con una cita real y permiso por escrito |
| Precio | Venta |
| Preguntas | Webinars y venta |
| Siguiente paso | Cierre de todas: qué sigue, quién y cuándo |

## Orden de cada presentación

Lo marcado con (dato real) solo entra si hay dato real; si no, la diapositiva no va. "El problema" y "Qué hacemos" usan la diapositiva de texto con gráfica o la de proceso, con el texto del sitio.

| Familia | Presentación | Diapositivas | Orden |
|---|---|---|---|
| Escaparate | Venta a cliente | 10 a 12 | Portada, El problema, Qué hacemos, Proceso por pasos, Comparación, Cita (dato real), Precio, Siguiente paso |
| Escaparate | Webinar: explicación de negocio | 15 a 25 | Portada, Agenda, Sección, El problema, Qué hacemos, Proceso por pasos, Texto con gráfica, Cita (dato real), Preguntas, Siguiente paso |
| Escaparate | Webinar: pitch para programas | 10 a 12 | Portada, El problema, Qué hacemos, Proceso por pasos, Cifra grande (dato real), Precio, Siguiente paso |
| Escaparate | Webinar: cómo funciona el producto | 12 a 18 | Portada, Agenda, Proceso por pasos, Texto con gráfica, Cifra grande, Preguntas, Siguiente paso |
| Entrega | Resultados para el cliente | 6 a 10 | Portada, Cifra sobre tinta, Texto con gráfica, Tabla, Siguiente paso |
| Interno | Explicación de resultados | 6 a 10 | Portada, Cifra grande, Texto con gráfica, Tabla, Siguiente paso |
| Interno | Explicación de una decisión | 5 a 8 | Portada, Texto con gráfica, Comparación, Decisión, Siguiente paso |
| Interno | Explicación de un proceso | 6 a 12 | Portada, Agenda, Proceso por pasos, Tabla, Preguntas |

## Reglas de contenido

- El título dice la conclusión, no el tema: "El martes vendiste menos de lo normal", no "Ventas del martes".
- Una idea por diapositiva. Si hacen falta dos títulos, son dos diapositivas.
- Toda cifra lleva su nivel de certeza y su fuente al pie, con fechas.
- Una gráfica por diapositiva, del catálogo. Nunca capturas de Excel ni de otra herramienta.
- Cifras sobre Frecuency solo con dato real. Las cifras de clientes, solo con su permiso.
- Lo que se dice va en las notas del presentador, no en la diapositiva. Las notas siguen la voz y tono.
- Siempre en claro. La tinta se usa como banda, una vez.
- Sin emojis, sin signos de exclamación, sin animaciones de entrada. La transición es un corte.

## Cómo se entregan en Canva y PowerPoint

- **PowerPoint:** un archivo maestro .pptx con un diseño por cada tipo de diapositiva de la biblioteca, los colores del sistema como tema y la escala de presentaciones como estilos.
- **Canva:** kit de marca con logo, colores y las dos fuentes, más una plantilla por familia con las mismas diapositivas.
- **Fuentes:** Newsreader y Schibsted Grotesk son de Google Fonts. En PowerPoint se instalan o se incrustan en el archivo; si no están, Georgia y Arial. En Canva hay que confirmar que ambas estén en la biblioteca o subirlas al kit.
- Las gráficas se arman con los colores del catálogo. Se exporta a PDF para enviar.
