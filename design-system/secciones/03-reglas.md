# Reglas

Cómo se acomodan las piezas para que cada pantalla nueva se sienta parte del mismo producto.

## Jerarquía

- Un solo H1 por vista.
- Un solo acento por pantalla: `frecuencia`. Los semánticos solo dicen estado.
- Una acción primaria por bloque. Lo demás es secundario o enlace.
- Texto principal en `tinta`, secundario en `grafito`. Nunca negro puro.
- El dato va primero y grande; la explicación va debajo y chica.

## Densidad

- Landing: secciones separadas por 64 px en escritorio, 48 en tableta y 40 en móvil. Tarjetas con 16 a 28 px de padding.
- App: `cuerpo-s` como base, tarjetas con 16 px, filas de 44 en el chat y 36 en dashboards, 16 px entre tarjetas.
- Máximo 4 cifras por fila en escritorio.
- Si una tarjeta necesita más de 3 niveles de texto, se parte en dos.

## Responsivo

- Quiebres: 640 y 1024. Se diseña móvil primero.
- Una columna en móvil, dos entre 640 y 1024, la retícula completa desde 1024. Contenedor máximo de 1280.
- El app es solo web de escritorio. La landing es lo que cambia entre anchos.
- Los tamaños de texto son los mismos en todos los anchos.
- Botones primario y secundario a ancho completo y de 48 px en móvil.
- Menú móvil: botón de 44 px que abre un panel blanco con las secciones, enlaces de 52 px y la acción principal a todo el ancho.
- Pestañas y chips con scroll horizontal, sin encogerse. Tablas anchas dentro de una caja con scroll horizontal.

## Accesibilidad

- Texto 4.5:1. Texto de 24 px o más, bordes de control e íconos 3:1.
- Foco visible siempre: anillo de 2 px `frecuencia`, separado 2 px.
- Objetivos táctiles de 44 px como mínimo.
- El estado nunca se comunica solo con color: punto más texto, o ícono.
- Botones de solo ícono con aria-label. Cada campo con etiqueta visible.

## Movimiento

| Token | Duración | Para |
|---|---|---|
| `d-instantaneo` | 100 ms | Presionar: escala 0.98 en botones, chips y pestañas |
| `d-rapido` | 150 ms | Hover, foco y cambios de color, con `e-estandar` |
| `d-medio` | 200 ms | Menús, avisos y ayuda emergente |
| `d-lento` | 300 ms | Modal y paneles laterales, con `e-entrada` |
| `d-marca` | 600 ms | Línea de señal, una vez, solo en escaparate |

- La barra de progreso de lectura (2 px `frecuencia` arriba de todo) sigue el scroll, 75 ms lineal.
- Nada se mueve solo más de una vez. Sin loops decorativos.
- Con movimiento reducido, solo cambios de opacidad de 150 ms o sin animación.

## Capas

`z-base` 0, `z-barra-fija` 100, `z-menu` 200, `z-cajon` 300, `z-modal` 400, `z-aviso` 500, `z-ayuda` 600. Saltos de 100 para que quepa algo nuevo entre dos capas.

## Estados de interacción

| Estado | Cómo se ve |
|---|---|
| Hover | Fondo `papel`. El botón primario pasa a `frecuencia-hover`. |
| Foco | Anillo de 2 px `frecuencia`, separado 2 px. |
| Presionado | Escala 0.98 con el tono de hover, en 100 ms. |
| Seleccionado | Fondo `papel` con marca azul de 3 px a la izquierda en filas y listas; borde azul y palomita en chips y menús. |
| Deshabilitado | Opacidad 40%. Sin hover ni escala. |
| Error | Borde `pulso` de 2 px y mensaje con ícono debajo. El borde crece sin mover el diseño. |
| Cargando | Círculo que gira y texto. El ancho no cambia. |
| Solo lectura | Sin borde, en tinta. Se puede seleccionar y copiar. |
