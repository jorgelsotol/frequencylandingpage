# Botón

Una acción con verbo y objeto; un solo primario por bloque.

- **Primario:** fondo `frecuencia`, texto blanco de 16 px en negrita, radio `r-sm`, sin sombra ni brillo. Hover a `frecuencia-hover`.
- **Secundario:** fondo `blanco` con borde suave, texto `tinta` de 14 px en negrita. Hover a `papel`.
- **De texto:** azul, sin fondo. Para Cancelar y acciones menores.
- **Peligro:** relleno `pulso`, texto blanco (5:1). Solo en la confirmación final de algo que no se puede deshacer.
- **Tamaños:** lg 48 para la acción principal de una pantalla, md 44 en formularios y modales, sm 36 en barras y tablas. En móvil, ancho completo y 48.
- **Estados:** foco con anillo de 2 px separado 2 px; presionado escala 0.98 en 100 ms; deshabilitado al 40% sin hover; cargando con círculo y texto, el ancho no cambia y no se presiona de nuevo.
- Ícono opcional a la derecha, de 16 px.
- Texto en tipo oración: "Pedir mi análisis", nunca "Aceptar" ni "Sí".
