# Formulario

Estados al enviar un formulario. Se usa en Agendar diagnóstico y en cualquier formulario del sitio o del app, con Campo, Botón y Alerta.

- Obligatorios: nombre y correo. Empresa y sistemas son opcionales.
- El error aparece al salir del campo o al enviar, nunca mientras se escribe.
- El mensaje dice qué falta, no que algo está mal: "Escribe tu nombre", no "Nombre inválido".
- Mientras se envía, el botón muestra el giro y dice "Enviando". Los campos quedan fijos. No se puede enviar dos veces.
- Si falla el envío, una alerta de error arriba del formulario y lo escrito se queda.
- Al enviar, el formulario se cambia por la confirmación con el correo que se escribió.
