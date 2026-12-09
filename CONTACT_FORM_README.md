# Formulario de Contacto Moderno - Eticpro

> El formulario no se muestra actualmente en la página principal; la sección de contacto presenta un enlace de correo y WhatsApp.

## 🎯 Características

El nuevo formulario de contacto incluye las siguientes características modernas y elegantes:

### ✨ Diseño y UX
- **Diseño moderno y elegante** con gradientes y sombras
- **Animaciones suaves** en todos los elementos interactivos
- **Responsive design** que se adapta a todos los dispositivos
- **Iconos intuitivos** para cada campo del formulario
- **Estados visuales claros** (focus, error, éxito)

### 🔧 Funcionalidades
- **Validación en tiempo real** con mensajes de error claros
- **Envío automático** a través del servidor propio
- **Industria opcional**; empresa y demás datos de contacto son obligatorios
- **Conservación de los datos** para facilitar la recuperación

### 🎨 Elementos Visuales
- **Gradientes modernos** en botones y fondos
- **Efectos hover** con transformaciones suaves
- **Colores consistentes** con la marca Eticpro
- **Tipografía clara** y legible
- **Espaciado optimizado** para mejor legibilidad

## 📁 Archivos Creados

1. **`src/components/ContactForm.jsx`** - Componente principal del formulario
2. **`src/pages/ContactPage.jsx`** - Página de ejemplo para mostrar el formulario
3. **`CONTACT_FORM_README.md`** - Este archivo de documentación

## 🚀 Cómo Usar

### 1. Importar el Componente
```jsx
import ContactForm from './components/ContactForm';
```

### 2. Usar en tu Página
```jsx
function MiPagina() {
  return (
    <div>
      <ContactForm />
    </div>
  );
}
```

### 3. Personalizar (Opcional)
El formulario está diseñado para ser completamente funcional sin configuración adicional, pero puedes personalizar:

- **Colores**: Modifica las clases de Tailwind CSS
- **Campos**: Edita el array `inputFields` en el componente
- **Validación**: Modifica la función `validateForm`
- **Envío**: Configura los servicios de correo y CRM utilizados por el formulario

## 📋 Campos del Formulario

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| Nombre | Text | ✅ | Nombre completo del usuario |
| Email | Email | ✅ | Dirección de correo electrónico |
| Teléfono | Tel | ✅ | Número de teléfono |
| Empresa | Text | ✅ | Nombre de la empresa |
| Industria | Text | ❌ | Tipo de industria (opcional) |
| Mensaje | Textarea | ✅ | Descripción del proyecto |

## 🎭 Estados del Formulario

### 1. **Estado Inicial**
- Formulario limpio con placeholders informativos
- Botón "Enviar Mensaje" habilitado

### 2. **Estado de Validación**
- Errores mostrados en tiempo real
- Campos con error tienen borde rojo
- Campos válidos tienen borde verde

### 3. **Envío**
- El formulario espera la respuesta del servidor durante un máximo de 30 segundos.
- Si se confirma el envío al servidor SMTP, se muestra la confirmación. Esto no garantiza la entrega en la bandeja de entrada.
- Si no se puede confirmar, se conservan los datos y se ofrece un correo de contacto. Un timeout no garantiza que el mensaje no se haya enviado.

## 🎨 Personalización

### Cambiar Colores
```jsx
// En el componente ContactForm.jsx
// Busca las clases de Tailwind y modifica:
// from-blue-600 to-blue-700 → from-[tu-color] to-[tu-color]
```

### Agregar Campos
```jsx
// En el array inputFields, agrega:
{
  field: 'nuevoCampo',
  icon: faNuevoIcono,
  placeholder: 'Nuevo campo',
  type: 'text',
  required: false
}
```

### Modificar Validación
```jsx
// En la función validateForm, agrega:
if (!formData.nuevoCampo.trim()) {
  newErrors.nuevoCampo = 'El nuevo campo es requerido';
}
```

## 🔗 Integración con API

El formulario envía los datos a `unbiax-main-server.onrender.com/api/landing-contact`. El servidor entrega el correo a `hello@unbiax.com` mediante SMTP, configurado con `MAILSERVER`, `MAILPORT`, `MAILUSER` y `PASSWORD` en el entorno del servidor. La ruta debe desplegarse antes que esta versión de la landing. El registro del prospecto en `scraperut.onrender.com/crm/prospects` es independiente; sus errores se registran en la consola y no bloquean la confirmación del correo.

## 📱 Responsive Design

El formulario está optimizado para:
- **Desktop**: Layout de 2 columnas para campos
- **Tablet**: Layout adaptativo
- **Mobile**: Layout de 1 columna, botones optimizados

## ♿ Accesibilidad

- **Navegación por teclado** completamente funcional
- **Screen readers** compatibles
- **Contraste de colores** optimizado
- **Focus visible** en todos los elementos interactivos
- **Reduced motion** respetado para usuarios sensibles

## 🎯 Próximos Pasos

1. **Agregar reCAPTCHA** para seguridad
2. **Agregar notificaciones** push

---

**¿Necesitas ayuda?** Contacta al equipo de desarrollo en hello@eticpro.com 