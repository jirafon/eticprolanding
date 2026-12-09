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
- **Preparación del correo** en la aplicación del visitante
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

### 3. **Correo preparado**
- El botón abre la aplicación de correo con el mensaje preparado.
- El visitante debe enviar el mensaje desde su aplicación. La página no puede confirmar la entrega.
- Los datos permanecen en el formulario y se ofrece un enlace para volver a abrir el borrador.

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

El formulario abre un enlace `mailto:` dirigido a `hello@unbiax.com` con los datos ingresados. Requiere una aplicación de correo configurada y que el visitante envíe el mensaje; si no tiene una, puede copiar los datos a su correo web. Al preparar el correo también se intenta registrar el prospecto en `scraperut.onrender.com/crm/prospects`, independientemente de que el visitante termine de enviarlo. Los errores de CRM se registran en la consola y la solicitud tiene un límite de espera de 30 segundos.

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