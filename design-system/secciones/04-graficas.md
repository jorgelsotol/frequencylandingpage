# Gráficas

Las gráficas son el producto. Se definen una vez para que se vean igual en el sitio, el app, el reporte y el mensaje de cada semana. El catálogo es cerrado: once tipos.

## Señal con rango, la gráfica base

Todas las demás salen de aquí.

| Parte | Especificación |
|---|---|
| Línea principal | 3.5 px, `frecuencia`, puntas redondas. Puntos huecos de 4 px. |
| Comparación | Periodo anterior en `grafito`, punteada de 2 px. Nunca otro color. |
| Rango esperado | Banda `menta` al 80% con bordes punteados verdes. |
| Fuera de rango | Punto `pulso` de 5.5 px con halo al 18%. Máximo uno o dos por gráfica. |
| Ejes | Solo líneas horizontales en tinta al 10%. Base en tinta al 22%. Etiquetas de 11 px en `grafito`. |
| Anotación | Caja blanca con borde, radio 8. Una sola por gráfica. |

## Tokens de gráfica

| Rol | Valor | Uso |
|---|---|---|
| serie-1 | `frecuencia` | Dato principal |
| serie-2 | `tinta` | Segundo dato, línea fina de 1.5 px |
| serie-3 | `grafito` | Comparación, punteada |
| rango-ok | `menta` | Banda de lo esperado |
| fuera | `pulso` | Fuera de rango. Solo el punto |
| eje | tinta 10% | Líneas horizontales |
| base | tinta 22% | Línea del cero y bordes de caja |

Sobre la banda de tinta: línea `tinta-linea`, fuera de rango `tinta-fuera`, dentro de rango `tinta-rango`, comparación y ejes `tinta-suave`, texto `papel`.

## Los once tipos y qué pregunta contestan

| La pregunta | La gráfica | Reglas |
|---|---|---|
| ¿Cómo voy esta semana? | Señal con rango | La base. |
| ¿Cómo se compara con antes? | Barras comparativas | Barra con radio 4 solo arriba, 20 px de ancho, 4 px entre pares, 28 px o más entre grupos. Base en cero. |
| ¿Cuánto cambió cada día? | Variación | Verde sube y rojo baja, siempre con signo. Es el único lugar donde el color va por signo. |
| ¿De dónde viene? | Ranking por canal | Barras horizontales: etiqueta, barra, valor y porcentaje. Fondo `humo` como total posible. |
| ¿Cómo llegué de un total a otro? | Cascada | Total en tinta, restas en humo oscuro, resultado en `frecuencia`. Cifra arriba de cada barra. Máximo 6 pasos. |
| ¿Cuándo pasa? | Mapa de calor | Escala `secuencial-1` a `-5`. Leyenda de menos a más debajo. La cifra aparece al pasar el cursor. |
| ¿Cómo cambió la mezcla? | Barras apiladas al 100% | Sustituye al pastel. Máximo 3 partes: frecuencia, tinta y humo, con 2 px blancos entre ellas. |
| ¿Voy a llegar a mi meta? | Avance contra meta | Fondo humo es el total, barra frecuencia lo que llevas, línea tinta la meta. No proyectamos. |
| ¿Cómo se mueven varias cifras? | Líneas, hasta 3 | Frecuencia 3.5 px, tinta 1.5 px y grafito punteada. Nombre al final de cada línea. |
| ¿Se mueven juntas dos cifras? | Dispersión | Puntos tinta al 55%, 4 px. Siempre marcada como asociación. Sin línea de tendencia. |
| Una sola cifra importante | Tarjeta de cifra | Número en `dato`, certeza arriba, una línea de lectura y una nota. Tendencia de 2.5 px sin ejes. |

## Certeza en la gráfica

Cada nivel se dibuja distinto, para que no dependa del color.

- **Hecho comprobado:** trazo sólido, puntos huecos.
- **Asociación:** marca vertical punteada con etiqueta en el momento. Se marca el momento, no la causa.

## Vacío, carga y pocos datos

Una marca que vende certeza debe decir cuándo no la tiene. El dato que falta se explica, no se rellena.

- **Vacío:** qué falta y el siguiente paso. "Todavía no hay ventas conectadas. Conecta tu punto de venta y en unos días vemos qué es normal para ti."
- **Cargando:** la línea pasa de ruido a señal una vez, en 600 ms. Con movimiento reducido aparece ya limpia.
- **Pocos datos:** no mostramos rango esperado hasta tener 14 días. "Tenemos 5 días de datos. Todavía no podemos decir qué es normal."

## Formato de números

Todo en cifras tabulares.

| Tipo | Ejemplo | Regla |
|---|---|---|
| Moneda | $128,400 | Sin centavos salvo que importen. Sin "MXN" en la cifra. |
| Eje | $10k, $20k | La "k" solo en ejes. |
| Cambio | ↑ 12% · +12% | Con signo en variaciones. |
| Rango | $110k a $135k | Con "a", sin guion. |
| Fecha | mar 25 nov | Día corto y mes corto en minúscula. |
| Semana | 25 a 30 nov | Rango con "a". |

## Accesibilidad

- Cada gráfica lleva título y una frase que dice qué muestra.
- El color nunca va solo: el fuera de rango lleva punto, etiqueta y texto.
- Ejes y etiquetas de 11 px mínimo y contraste 4.5:1.
- Los datos tienen tabla alterna para lectores de pantalla.
- Controles de la gráfica con 44 px de área.

## Lo que no se hace

- Pastel, anillo y 3D. Doble eje vertical.
- Degradados y sombras en las marcas.
- Más de 3 series en una gráfica: se parte en dos.
- Verde y rojo por signo fuera de las variaciones.
- Etiquetas de ejes rotadas. Si no caben, se acortan.
- Barras con eje que no empieza en cero.
- Leyenda lejos de la gráfica: va debajo.
- Rellenar con cifras inventadas para que se vea llena.
