# Gobernanza

Reglas para que el sistema no se rompa cuando el equipo agrega vistas, el texto base para Stitch y las variables de código.

## Cómo nombrar

Dos capas. La base guarda el valor. El rol dice para qué se usa. Las pantallas solo usan roles; así un cambio de color se hace en un solo lugar.

| Base | Rol |
|---|---|
| `color.tinta` | `texto.principal` → tinta |
| `color.grafito` | `texto.secundario` → grafito |
| `color.papel` | `fondo.pagina` → papel |
| `color.blanco` | `fondo.tarjeta` → blanco |
| `color.frecuencia` | `accion.primaria` → frecuencia |
| `color.pulso-texto` | `estado.alerta.texto` → pulso-texto |

- Tokens en español, minúsculas, con guion.
- Componentes: Nombre / Variante / Estado. Ejemplo: Botón / Primario / Hover.
- Estados siempre con las mismas palabras: default, hover, foco, presionado, deshabilitado, error, cargando.

## Lo que no se hace

- Colores hex sueltos fuera de la paleta.
- Ámbar o pulso como texto chico sobre su tinte.
- Violeta como acento principal.
- Degradados de fondo y brillos.
- Hipótesis u opiniones en los textos: la marca da hechos.
- Círculo rojo dentro del app.
- Negro puro o sombras negras.
- Tamaños de texto fuera de la escala.
- Títulos con Cada Palabra En Mayúscula.
- Tarjetas con borde de color a la izquierda.
- Emojis en la interfaz.
- Más de un botón primario por bloque.

## Cómo agregar algo nuevo

1. Armarlo primero solo con tokens y componentes de este sistema.
2. Si falta algo, buscar si es una variante de un componente existente antes de crear uno nuevo.
3. Si es nuevo, definirlo con todos sus estados: default, hover, foco, presionado, deshabilitado, error y cargando si aplica.
4. Revisar contraste, objetivos de 44 px y la versión móvil.
5. Agregarlo con etiqueta pendiente hasta que se use en dos vistas. Entonces pasa a fija.
6. Actualizar el texto para Stitch y subir la versión: v2.1 para piezas nuevas, v3 si cambia un token base.

## Cifras sin respaldo

Los ejemplos se marcan como datos de ejemplo. Sobre la empresa, solo con dato real.

## Texto para Stitch

Pégalo como instrucción de diseño del proyecto antes de pedir pantallas. Cuando cambie un token, se cambia aquí primero.

```text
Sistema de diseño de Frecuency (v2). Frecuency es el analista de datos externo para PyMEs de México y Latinoamérica. Estilo claro, cálido y sobrio: hojas de papel planas con cuadrícula, no tarjetas flotantes.

Color: fondo papel #FBF7F2 con cuadrícula de líneas cada 24px en tinta: al 10% en la landing, 8% en reportes y 5% en el app. Superficies blancas #FFFFFF con borde 1px rgba(35,32,95,0.22). Texto principal tinta #23205F y secundario grafito #5A564F. Acento único azul frecuencia #2349C9 (hover #1B3AA6), solo para la acción principal, enlaces y el dato. Estados: estable #177E63, pulso #D73220, ámbar #DFA032; como texto usar estable-texto #11634E, pulso-texto #A8261A y ámbar-texto #8A5A0A. Tintes: cielo #DEEBFC, menta #DCEFE6, durazno #FDE4D8, ámbar-tinte #FBEBCB, humo #E9E2D8. Cada color tiene escala de 50 a 900 y el color con nombre es el paso 600. Información va en tinta, no en azul. Sin negro puro ni degradados.

Tipografía: Newsreader 500 para titulares, cifras grandes y citas desde 34px. Schibsted Grotesk para todo lo demás. Pesos 400, 500 y 700. Etiquetas en Schibsted bold 11px, mayúsculas, tracking 0.08em, una línea. Escala: 52, 46 (cifras), 34, 18, 17, 16, 14, 13, 12, 11. No hay tamaños fuera de la escala, tampoco en la landing. Altura de línea 1.5 en interfaz y 1.6 en textos largos. Cifras tabulares. Títulos en tipo oración.

Logo: la palabra frecuency en Schibsted bold minúsculas con punto final rojo #D73220, y el símbolo de tres arcos de un cuarto de círculo que salen de un punto rojo hacia arriba y a la derecha. Sin cuadro de color detrás, salvo en el ícono de app. Sobre tinta: arcos #7FA6F5 y palabra papel.

Forma: tarjetas planas con radio 8px, borde y sin sombra. Botones planos con radio 6px y alturas 36, 44 y 48px: principal azul con texto blanco, secundario blanco con borde, de texto azul y de peligro relleno #D73220. Campos de 44px con radio 6px, etiqueta arriba, ayuda o error debajo. Solo dos sombras: corta para menús y larga para ventanas. Radios: 0, 4, 6, 8, 12 y completo. Bordes de 1px y 2px.

Estados: hover en fondo papel; seleccionado en papel con marca azul de 3px a la izquierda; foco con anillo azul de 2px; deshabilitado al 40% de opacidad; error con borde rojo de 2px y mensaje con ícono; solo lectura sin borde, como dato. Presionar: escala 0.98.

Componentes: casillas con relleno azul; interruptor rectangular con radio 4; ayuda emergente en hoja de tinta; avatar con iniciales sobre tinta, sin foto; enlaces subrayados; alertas con fondo de tinte y texto del tono; aviso temporal en hoja de tinta abajo al centro; modal de 560px máximo con radio 12 y fondo tinta al 40%. Tablas con línea fina entre filas, filas de 44px (36 en dashboards), texto a la izquierda y cifras a la derecha, variación con flecha y signo en verde si sube y rojo si baja.

Certeza: todo dato lleva su nivel. Hecho comprobado (punto verde) o Asociación (punto azul). La marca da hechos, nunca hipótesis.

App: barra superior blanca de 56px con Chat, Dashboards y Datos, selector de grupo y avatar. Chat en dos columnas: la respuesta al centro y la conversación al lado, de 360px. Cada respuesta trae certeza, cifra grande, gráfica, explicación y Cómo lo calculamos.

Gráficas: serie principal azul de 3.5px, comparación grafito punteada, rango esperado en banda menta y fuera de rango con punto rojo. Máximo 3 series. Sin pastel, 3D ni doble eje.

Íconos: set propio de trazo técnico de 1.5px, puntas rectas y ángulos de 0, 45 y 90 grados, sin fondos de color. Imagen: sin fotos; ilustración de línea técnica o pantallas del producto, sin marcos de dispositivo.

Modo oscuro, solo en el app: fondo #13122B, superficies #1D1B3D y #28264F, texto #FBF7F2 y #B9B4D9, azul #7FA6F5 (hover #C4D6FB), verde #3FBF93, rojo #FF6A55, ámbar #E8B04A. Sin sombras.

Layout: base de 4px y espaciado 4, 8, 12, 16, 20, 24, 32, 40, 48 y 64. Contenido de 1120px con márgenes de 80px en escritorio, 40px en tableta y 20px en móvil, 12 columnas. Quiebres en 640 y 1024px. En la landing las secciones se separan con 64px en escritorio, 48 en tableta y 40 en móvil. Una acción principal por bloque. Objetivos táctiles de 44px. Círculo rojo a mano solo en landing y reportes, uno por hoja, nunca en el app.

Presentaciones: 16:9 en 1920 × 1080, siempre en claro. Escala de 160, 120, 64, 36, 32, 22 y 20 px; márgenes de 96 y 80, 12 columnas; al pie logo, fuente de los datos y número. Tres familias: escaparate (venta y webinars), entrega (resultados para el cliente) e interno. El título dice la conclusión; una idea y una gráfica por diapositiva.

Voz: de tú, en español de México. Lo importante primero, frases cortas, solo hechos. Sin emojis ni signos de exclamación. Botones con verbo y objeto.
```

## Variables de código

La fuente única para el equipo. El sitio y el app las usan tal cual; si falta una, se agrega aquí primero.

```css
:root {
  /* color base */
  --tinta:#23205F; --grafito:#5A564F; --papel:#FBF7F2; --blanco:#FFFFFF; --humo:#E9E2D8;
  --frecuencia:#2349C9; --frecuencia-hover:#1B3AA6; --estable:#177E63; --pulso:#D73220; --ambar:#DFA032;
  --estable-texto:#11634E; --pulso-texto:#A8261A; --ambar-texto:#8A5A0A;
  --cielo:#DEEBFC; --menta:#DCEFE6; --durazno:#FDE4D8; --ambar-tinte:#FBEBCB;
  --borde:rgba(35,32,95,.22); --borde-suave:rgba(35,32,95,.10);
  /* escalas de 50 a 900: el color con nombre es el 600 */
  --azul-50:#F4F6FC; --azul-100:#E5E9F9; --azul-200:#C6D0F1; --azul-300:#A3B3E8; --azul-400:#7B92DF; --azul-500:#4F6DD4; --azul-600:#2349C9; --azul-700:#233FAE; --azul-800:#233494; --azul-900:#232C7F;
  --neutro-50:#F3EFEA; --neutro-100:#E8E4DE; --neutro-200:#D1CDC8; --neutro-300:#B7B3AE; --neutro-400:#9A9690; --neutro-500:#7A7670; --neutro-600:#5A564F; --neutro-700:#4C4853; --neutro-800:#3E3B57; --neutro-900:#34305A;
  --verde-50:#F3F9F7; --verde-100:#E3F0EC; --verde-200:#C3DDD6; --verde-300:#9EC9BD; --verde-400:#74B2A1; --verde-500:#459882; --verde-600:#177E63; --verde-700:#1A6662; --verde-800:#1D4F61; --verde-900:#1F3C60;
  --rojo-50:#FDF5F4; --rojo-100:#FAE6E4; --rojo-200:#F5CAC5; --rojo-300:#EEA9A1; --rojo-400:#E78479; --rojo-500:#DF5B4D; --rojo-600:#D73220; --rojo-700:#AA2E30; --rojo-800:#7D2940; --rojo-900:#59254C;
  --ambar-50:#FDFAF5; --ambar-100:#FBF4E6; --ambar-200:#F7E6CA; --ambar-300:#F2D7A9; --ambar-400:#ECC684; --ambar-500:#E5B35B; --ambar-600:#DFA032; --ambar-700:#B0803D; --ambar-800:#816048; --ambar-900:#5B4652;
  /* roles */
  --texto-principal:var(--tinta); --texto-secundario:var(--grafito);
  --fondo-pagina:var(--papel); --fondo-tarjeta:var(--blanco);
  --accion-primaria:var(--frecuencia); --accion-primaria-hover:var(--frecuencia-hover);
  /* tipografía */
  --f-titulo:'Newsreader', Georgia, serif; --f-texto:'Schibsted Grotesk', Arial, sans-serif;
  --t-display:52px; --t-dato:46px; --t-titulo-1:34px; --t-titulo-2:18px;
  --t-cuerpo-l:17px; --t-cuerpo:16px; --t-cuerpo-s:14px; --t-detalle:13px; --t-etiqueta:12px; --t-caps:11px;
  --peso-texto:400; --peso-medio:500; --peso-fuerte:700;
  --lh-ui:1.5; --lh-lectura:1.6; --ls-display:-0.02em; --ls-titulo:-0.015em; --ls-sub:-0.01em; --ls-caps:0.08em;
  /* espacio y retícula */
  --s-4:4px; --s-8:8px; --s-12:12px; --s-16:16px; --s-20:20px; --s-24:24px; --s-32:32px; --s-40:40px; --s-48:48px; --s-64:64px;
  --contenido:1120px; --contenedor-max:1280px; --margen:20px; --seccion:40px;
  /* forma */
  --r-0:0; --r-4:4px; --r-6:6px; --r-8:8px; --r-12:12px; --r-full:999px; --borde-1:1px; --borde-2:2px;
  --sombra-corta:0 1px 3px rgba(35,32,95,.10); --sombra-ventana:0 35px 80px -35px rgba(35,32,95,.24);
  /* controles, capas y movimiento */
  --c-sm:36px; --c-md:44px; --c-lg:48px;
  --z-base:0; --z-barra-fija:100; --z-menu:200; --z-cajon:300; --z-modal:400; --z-aviso:500; --z-ayuda:600;
  --d-instantaneo:100ms; --d-rapido:150ms; --d-medio:200ms; --d-lento:300ms; --d-marca:600ms;
  --e-estandar:cubic-bezier(.4,0,.2,1); --e-entrada:cubic-bezier(0,0,.2,1); --e-salida:cubic-bezier(.4,0,1,1);
}
/* quiebres: 640 y 1024 */
@media (min-width:640px)  { :root { --margen:40px; --seccion:48px; } }
@media (min-width:1024px) { :root { --margen:80px; --seccion:64px; } }
/* modo oscuro, solo en el app: sigue al sistema o a la elección de la persona */
[data-tema="oscuro"] {
  --fondo-pagina:#13122B; --fondo-tarjeta:#1D1B3D; --fondo-elevado:#28264F;
  --texto-principal:#FBF7F2; --texto-secundario:#B9B4D9;
  --accion-primaria:#7FA6F5; --accion-primaria-hover:#C4D6FB; --estable:#3FBF93; --pulso:#FF6A55; --ambar:#E8B04A;
  --borde:rgba(251,247,242,.16); --sombra-corta:none; --sombra-ventana:none;
}
```
