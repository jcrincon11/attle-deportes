# Rediseño Attle: plan de implementación

**Goal:** corregir el flujo de cotización y rediseñar la página.
**Spec:** docs/superpowers/specs/2026-12-23-rediseno-attle-design.md
**Ejecución:** nativa, en la rama `rediseno-hallmark`, sin publicar.

## Review Focus
1. Nombre con HTML: llega escapado al correo.
2. WhatsApp con espacios o +57: se normaliza a 10 dígitos.
3. Cantidad que no es múltiplo de 10 (un equipo de 18): se acepta.
4. Archivo que no es imagen o pasa de 4 MB: 400 con mensaje.
5. Falla el envío: el cliente conserva sus datos y puede mandarlos por WhatsApp.

## Tareas
- [x] 1. Dependencias: Next y eslint-config-next 16.5.3, quitar three/@react-three, `eslint.config.mjs`, `npm test`.
- [x] 2. `lib/cotizacion.ts`: `validarCotizacion(form)`, `escapeHtml(s)`, `construirCorreo(datos)`, `enlaceWhatsApp(datos)`; pruebas en `tests/cotizacion.test.ts` primero.
- [x] 3. `app/api/cotizar/route.ts`: usa la librería, honeypot, límite por IP, remitente por variable de entorno.
- [x] 4. `lib/contenido.ts`: productos, clientes, proceso y contacto en un solo lugar.
- [x] 5. Tokens, base y secciones; el botón de cada producto preselecciona el tipo en el cotizador.
- [x] 6. Metadatos, icono, imagen social, robots y sitemap.
- [x] 7. Pruebas, lint, tipos, build, barrido de Hallmark y recorrido en escritorio y móvil.
