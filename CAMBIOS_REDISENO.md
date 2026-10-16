# Rediseño Eticpro

- Tipografía sans serif, azul profundo y superficies más sobrias.
- Nuevo mensaje sobre costo de la gestión dispersa.
- Calculadora local de costo anual y escenarios editables, sin envío de datos.
- Casos de riesgo y conexión con Unbiax, con detalles metodológicos reservados.
- Vizora: datos, accesos y privacidad; discovery Business Central separado de migración.
- Conservados video original, logo real, todos los recursos gráficos, clientes, testimonio, formulario y autoevaluación. Los ocho módulos ahora usan los GIF originales.
- Nuevo contenido comercial en español; rutas y contenido previos en inglés y portugués conservados.
- Corregido módulo analytics faltante en el ZIP original para permitir compilar.

## Uso

Requiere Node 20 o superior. Ejecuta `npm ci` y `npm start` para desarrollo; `npm run build` para producción.

## Verificación

Compilación de producción correcta. Pruebas de calculadora, valores inválidos y selector de casos aprobadas. Recursos originales comparados byte por byte. Sin prueba de envío del formulario ni revisión visual en navegador.

## Actualización de oferta comercial

Tres ofertas: cumplimiento con evidencia; Eticpro más diagnóstico de exposición del ERP; cumplimiento conectado al negocio. Nuevo encabezado y accesos a evaluación de gestión y revisión de ERP. Diagnóstico con entregables definidos. MFA según implementación y servicios de integración y OT a medida, sin atribuirles cobertura automática.

## Enfoque simplificado

Portada centrada en evidencia; clientes, preguntas de negocio, módulos con demostraciones y beneficios, testimonio, costo de gestión y bloque desplegable de Unbiax. Retiradas las tres ofertas extensas, el desarrollo OT, la migración y las secciones repetidas de la página.

## SEO

HTML prerenderizado por idioma, títulos y descripciones coherentes, canonical por ruta, alternates recíprocos y sitemap generado con las URLs canónicas. Datos Organization, WebSite, SoftwareApplication y WebPage sin precios inventados ni FAQ duplicada. Vista previa social conservada. Cubiertas JPG livianas en las demostraciones. Validación: npm run check:seo después de npm run build.

La indexación real requiere publicar el proyecto en eticpro.com y revisar Search Console; la vista privada no es indexable. No se cambiaron configuraciones de Google Ads ni de verificación.
