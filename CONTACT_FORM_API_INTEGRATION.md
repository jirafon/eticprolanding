# Integración del Formulario de Contacto con API de Eticpro

## Resumen de cambios

El formulario de contacto ha sido actualizado para conectarse directamente al servidor de Eticpro en lugar de usar FormSubmit.

### Cambios realizados

1. **ContactForm.jsx**
   - Cambio del endpoint: ahora usa `${REACT_APP_ETICPRO_API_URL}/api/landing-contact`
   - El endpoint se configura mediante variable de entorno
   - Validación completa de campos
   - Deshabilita el botón mientras se procesa
   - Manejo de errores mejorado

2. **.env**
   - Agregada nueva variable: `REACT_APP_ETICPRO_API_URL=http://localhost:3000`
   - Esta URL debe ser actualizada en diferentes ambientes

3. **.env.example**
   - Creado como documentación de las variables de entorno disponibles

4. **ContactForm.test.jsx**
   - Actualizados tests para usar el nuevo endpoint
   - Tests validan el payload correcto en formato JSON

## Configuración

### Variable de entorno

```bash
# Desarrollo local
REACT_APP_ETICPRO_API_URL=http://localhost:3000

# Producción (ejemplo)
REACT_APP_ETICPRO_API_URL=https://api.eticpro.com
```

### Payload enviado

```json
{
  "name": "Nombre del cliente",
  "email": "correo@example.com",
  "phone": "+56912345678",
  "company": "Empresa S.A.",
  "industry": "Minería",
  "message": "Mensaje de consulta"
}
```

**Campos requeridos:**
- `name` (Nombre)
- `email` (Email válido)
- `phone` (Teléfono)
- `company` (Empresa)
- `message` (Mensaje)

**Campos opcionales:**
- `industry` (Industria)

## Respuesta esperada del servidor

**Éxito (HTTP 200):**
```json
{
  "ok": true,
  "message": "Contact form submitted successfully"
}
```

**Error (cualquier HTTP no 200 o `ok: false`):**
```json
{
  "ok": false,
  "message": "Error description"
}
```

## Validación en el cliente

- **Email:** Se valida con regex `^[^\s@]+@[^\s@]+\.[^\s@]+$`
- **Campos requeridos:** Se verifica que no estén vacíos
- **Honeypot:** Campo oculto anti-spam (si se llena, no se envía)
- **Timeout:** 30 segundos para completar la solicitud

## Comportamiento del formulario

1. **Llenado:** Usuario completa los campos
2. **Validación:** Se validan en cliente (email, campos requeridos)
3. **Envío:** Se desactiva el botón y se muestra "Enviando..."
4. **Respuesta:**
   - **Éxito:** Muestra mensaje verde y limpia el formulario
   - **Error:** Muestra mensaje de error y ofrece email de contacto fallback
   - **Timeout:** Preserva datos y muestra error
   - **Validation error:** Muestra mensaje de validación, mantiene datos

## Tests

Ejecutar los tests del formulario:

```bash
npm test -- --testPathPattern=ContactForm --watchAll=false
```

Todos los tests deben pasar:
- ✓ Envío exitoso del formulario
- ✓ Preservación de datos ante errores
- ✓ Protección contra honeypot
- ✓ Manejo de timeout

## Notas de seguridad

- **Sin credenciales:** El servidor es responsable del envío de emails
- **Sin SMTP en cliente:** No hay credenciales SMTP expuestas en el navegador
- **Validación en servidor:** El servidor debe validar todos los campos nuevamente
- **Rate limiting:** Recomendado implementar rate limiting en el servidor
