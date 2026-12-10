# Configuración del Formulario de Contacto - Eticpro Landing

## Resumen
El formulario de contacto de la landing (`ContactForm.jsx`) ahora usa el servidor backend de eticpro en lugar de FormSubmit.

## Flujo de envío

```
Landing (eticpro.com)
    ↓
POST https://unbiax-main-server.onrender.com/api/landing-contact
    ↓
Servidor eticpro (Node.js/Express)
    ↓
Nodemailer + SMTP Mailgun
    ↓
hello@eticpro.com
```

## Configuración del Servidor (eticpro/server)

### 1. Archivo: `/routes/landingContact.js`

**Funcionalidad:**
- Recibe POST con campos: `name`, `email`, `phone`, `company`, `industry`, `message`
- Valida campos requeridos y longitudes máximas
- Usa nodemailer para enviar email a través de SMTP
- Rate limiting: máximo 15 peticiones por minuto por IP
- Responde con `{ ok: true }` si es exitoso

**Validaciones:**
```
- name: máximo 120 caracteres (requerido)
- email: máximo 254 caracteres, formato válido (requerido)
- phone: máximo 50 caracteres (requerido)
- company: máximo 160 caracteres (requerido)
- industry: máximo 160 caracteres (opcional)
- message: máximo 5000 caracteres (requerido)
```

### 2. Archivo: `/index.js`

**Montaje de rutas:**
```javascript
import landingContactRoutes from "./routes/landingContact.js";
// ...
app.use("/api/landing-contact", landingContactRoutes);
```

### 3. Variables de entorno en `.env`

```
MAILSERVER=smtp.mailgun.org        # Servidor SMTP
MAILPORT=465                       # Puerto SMTP
MAILUSER=compliance@mg.eticpro.com # Email remitente
PASSWORD=Polpol00-                 # Contraseña SMTP
```

## Configuración de la Landing (landing-eticpro)

### Archivo: `src/components/ContactForm.jsx`

**Endpoint:**
```javascript
const endpoint = 'https://unbiax-main-server.onrender.com/api/landing-contact';
```

**Payload enviado:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "company": "string",
  "industry": "string",
  "message": "string"
}
```

**Respuesta esperada (éxito):**
```json
{
  "ok": true
}
```

**Respuesta en error (400 - validación):**
```json
{
  "error": "Invalid contact information"
}
```

**Respuesta en error (503 - email):**
```json
{
  "error": "Could not send contact email"
}
```

## Prueba del endpoint

```bash
curl -X POST "https://unbiax-main-server.onrender.com/api/landing-contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "phone": "+56912345678",
    "company": "Acme Corp",
    "industry": "Tecnología",
    "message": "Me interesa conocer más sobre Eticpro"
  }'
```

## Despliegue

1. **Servidor backend:** Render (unbiax-main-server.onrender.com)
   - El endpoint `/api/landing-contact` debe estar disponible y funcionando
   - Variables de entorno configuradas en Render

2. **Landing frontend:** Estática en Render o similar
   - Compilada con `npm run build`
   - Archivo `build/` listo para desplegar
   - El endpoint en `ContactForm.jsx` apunta a la URL del servidor backend

## Cambios realizados

### 2026-12-10

**Landing (commit 2a21e52):**
- Cambio de endpoint: FormSubmit → servidor backend
- Simplificación del payload
- Eliminación de lógica de activación

**Servidor (commit 9962db2):**
- Destinatario actualizado a `hello@eticpro.com`
- Validación y rate limiting activos
- Nodemailer + SMTP Mailgun configurados
