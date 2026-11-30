# App

Cómo se arma el app. Es solo web de escritorio, con intensidad de trabajo: cuadrícula baja, sin círculo rojo y sin animaciones de marca.

## Navegación

- Barra superior blanca de 56 px. Logo a la izquierda, cuenta a la derecha. Sin barra lateral.
- Tres opciones: **Chat**, **Dashboards** y **Datos**. Datos abre **Fuentes** (tus archivos y hojas conectadas) y **Definiciones** (lo que preparamos con tus datos).
- El selector de grupo va fijo en la barra y aplica a todas las pantallas. Cada chat guarda su grupo.
- Lo demás va en el menú de la cuenta.
- Ítem normal: `grafito`, peso normal. Hover: fondo `papel`, texto `tinta`. Activo: `tinta` en negrita con línea azul de 2 px abajo. Foco: anillo de 2 px.
- Menú de Datos: hoja blanca, radio 8, `sombra-corta`. Cada opción dice qué hay adentro en una línea. Se cierra con Esc o al hacer clic fuera.

## Primeros pasos

Sustituye al inicio hasta que el usuario hace su primera pregunta. Tres pasos con su estado (listo, en proceso o pendiente), y cada paso dice quién lo hace:

1. Conecta tus datos.
2. Preparamos tus definiciones. Lo hacemos nosotros; no le pide nada al usuario y avisa por correo.
3. Haz tu primera pregunta. El botón se ve desde el inicio, apagado, para que se sepa a dónde se llega.

## Chat

- Dos columnas: la respuesta en el centro y la conversación al lado, de 360 px. La lista de conversaciones se abre desde el ícono de lista.
- La pregunta aparece una sola vez, en la conversación. La hora va corta (20:57); la fecha solo como encabezado de la lista.
- Cada respuesta lleva, en este orden: nivel de certeza, la cifra grande, la gráfica o tabla, la explicación y "Cómo lo calculamos".
- Cada pregunta se contesta con la gráfica del catálogo que mejor la responde.
- Con tabla: la gráfica arriba y la tabla debajo. La tabla muestra 5 filas; el resto se abre con "Ver las N filas". Al pie: Descargar, Copiar y Guardar como dashboard.
- Si algo no existe en los datos: "No encontramos «ventas de 2024»" y lo que sí podemos calcular, como botones. El usuario no necesita saber qué es una métrica.
- Carga: una sola indicación, en la conversación, con los pasos ("Buscamos en tus datos", "Calculando", "Armando la gráfica"). El centro muestra un esqueleto del tamaño de la respuesta.

## Dashboards

- Un dashboard se crea guardando una respuesta del chat.
- Versión compacta sobre la cuadrícula baja: tarjetas de cifra arriba (máximo 4 por fila), gráficas grandes abajo, tablas con filas de 36 px.
- Vacío: "Todavía no tienes dashboards. Cuando una respuesta del chat te sirva, guárdala como dashboard y la verás aquí." Acción: Ir al chat.

## Íconos

El set del grupo Iconos: Chat, Dashboards, Datos, Fuentes, Definiciones, Conversaciones, Nueva, Enviar, Subir archivo, Conectar hoja, Sincronizar, Configurar, Eliminar, Buscar, Cerrar, Menú, Éxito, Error, Cuenta, Respuesta de IA, Descargar, Copiar, Subió, Bajó, Ordenar y Tabla vacía. Reglas en el README.

Un ícono nuevo se dibuja con las mismas reglas. No se mezcla con sets descargados.

## Vistas de error

Página no encontrada (404) y error general (500). El sitio usa las mismas dos páginas, con la barra del sitio; el app, con la barra del app.

| | 404 | 500 |
|---|---|---|
| Etiqueta | Error 404 | Error 500 |
| Título | Esta página no existe. | No pudimos cargar esta página. |
| Texto | Puede que el enlace esté mal escrito o que la página ya no esté. | El problema es de nuestro lado, no de tu conexión. Inténtalo de nuevo en unos minutos. |
| Acción principal | Ir al inicio | Intentar de nuevo |
| Secundaria | Agendar diagnóstico | Ir al inicio |
| Ilustración | La línea de señal llega a una línea punteada vertical: "Sin datos aquí". | La señal cae fuera de la banda de rango hasta el punto rojo: "Se cortó la señal". |

- Hoja con `cuadricula-alta`, texto a la izquierda e ilustración en una hoja blanca a la derecha.
- La ilustración usa solo el trazo de 1.5 px, la línea azul, la banda menta y el punto rojo. Sin personajes.
- Sin bromas ni disculpas largas. Se usa "No pudimos", nunca "Ocurrió un error".
