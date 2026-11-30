# Campo

Un solo orden para todos los campos del producto: etiqueta, campo y ayuda o error.

- Campo de 44 px, fondo `papel`, borde `borde-campo`, radio `r-sm`, texto de 14 px. Placeholder en `grafito` al 70%.
- Etiqueta de 12 px en negrita, `tinta`. Si es obligatorio, se agrega la palabra "obligatorio" en `grafito` y peso normal, sin asterisco.
- Ayuda de 12 px en `grafito`, siempre visible, también con el campo vacío.
- Foco: borde `frecuencia` y anillo al 35%.
- Error: borde `pulso` de 2 px (crece sin mover el diseño) y mensaje con ícono que reemplaza a la ayuda. Dice qué pasó y cómo resolverlo.
- Deshabilitado: fondo `humo`, sin borde, texto apagado.
- Cargando: círculo a la derecha mientras se valida.
- Espacios: 6 px entre etiqueta y campo, 6 px entre campo y ayuda, 20 px entre un campo y el siguiente.
- Tipos: correo, contraseña con Mostrar, moneda con prefijo y sufijo, fecha, archivo con zona para arrastrar y área de texto con contador.
