# Contáctenos — Eticpro con FormSubmit (igual a Unbiax)

## Integración

Se reutiliza el mismo sistema encontrado en batonpasslanding-main/public/app.js,
líneas 115–141: FormSubmit por AJAX directo al buzón hello@eticpro.com.
Eticpro conserva el formulario integrado en su landing, con textos ES/EN/PT.

POST https://formsubmit.co/ajax/hello@eticpro.com
Content-Type: application/json
Accept: application/json

Parámetros iguales al ejemplo Unbiax:
- name, email y _replyto (correo del visitante para responder).
- _subject: Eticpro · Nueva consulta comercial (identifica el origen).
- _template: table.
- _captcha: false (igual que el ejemplo; sin interruptor CAPTCHA en pantalla).
- _honey: campo oculto antispam; si contiene texto no se envía.
- Datos comerciales: Nombre, Correo, Teléfono, Empresa, Industria, Mensaje,
  Origen e Idioma.

Solo se muestra éxito si HTTP es correcto y success es true o "true".
Si la respuesta indica activación, se informa y se conservan los campos.
Si hay otro error o timeout, se conservan los datos y se ofrece el email
directo. Una respuesta de éxito significa que FormSubmit aceptó el envío,
no garantiza entrega en la bandeja de entrada.

No se envía a CRM ni se utiliza una copia explícita a otra casilla.
No se usan contraseñas SMTP, claves JWT, un servidor Node adicional ni
adaptadores Netlify/Render. SmartRisk y la landing original de Unbiax
no se modifican.

## Despliegue en Render

Puede mantenerse el tipo de hosting Static Site de Eticpro. Usar la raíz
del repositorio y la configuración original de compilación:

- Build Command: npm ci && npm run build
- Publish Directory: build

La salida incluye las páginas de SEO existentes y la configuración del
sitio original. No es necesario configurar SMTP, API keys ni variables
de autenticación Unbiax.

Si ya habías aplicado la variante Web Service o Netlify entregada antes,
esta versión completa reemplaza esa variante. No usar su comando
start:render ni su adaptador de contacto: usar la configuración estática
original. Si se cambió el tipo del servicio en Render, comprobar el nuevo
Static Site antes de transferir el dominio; no eliminar un servicio activo
hasta confirmar el funcionamiento.

## Activación y verificación de la casilla

FormSubmit puede exigir activación del formulario/origen. Aunque Unbiax use
el mismo buzón, no se ha verificado si Eticpro ya está activado.

1. Desplegar la landing.
2. Enviar un formulario de prueba desde Eticpro.com con datos ficticios.
3. Revisar hello@eticpro.com (incluida carpeta de spam). Si llega un correo
   de activación de FormSubmit, confirmar con Activate Form.
4. Comprobar que la consulta llegó con el asunto de Eticpro y que Reply-To
   corresponde al correo del visitante. Si había una consulta pendiente,
   verificar antes de reenviarla para evitar duplicados.

El proveedor procesa los datos fuera de Eticpro y puede retener envíos
pendientes de activación. El formulario lo informa y solicita no incluir
datos sensibles. FormSubmit recomienda mantener CAPTCHA para mayor
protección; se conserva la configuración _captcha:false del ejemplo
solicitado. El honeypot es una protección básica, no impide todo el spam.
Revisar términos/privacidad del proveedor y el aviso de privacidad de
Eticpro antes de producción.

Referencia: https://formsubmit.co/documentation
Activación y ayuda: https://formsubmit.co/help

## Pruebas locales

npm ci
CI=true npm test -- --watchAll=false --runInBand
npm run build

Las pruebas usan fetch simulado y no envían mensajes reales. Verifican el
contrato AJAX, destinatario, todos los campos, Reply-To, éxito booleano o
texto, activación, errores, honeypot y timeout. La prueba real de entrega
debe realizarse tras el despliegue.
