# Rediseño de Attle Deportes: diseño

**Estado:** aprobado el 2026-12-23.

**Por qué:** el sitio existe para que clubes, escuelas y empresas pidan cotización. Hoy el botón "Cotizar" no lleva al cotizador, las fotos reales casi no se ven y las galerías muestran relleno.

**Metas:** cotizar en un clic desde cualquier punto; fotos reales a color; servidor que valida; texto legible; Next.js sin vulnerabilidades conocidas.

**No metas:** carrito, pagos, precios, publicar el sitio.

**Se conserva:** logo, rojo #CC0000, textos, cifras (por verificar), pasos del cotizador, datos de contacto.

**Enfoques:** (1) retoque sobre el diseño oscuro: rápido, pero deja las fotos escondidas; (2) **rediseño como catálogo con cotizador: elegido**; (3) tienda con carrito: no hay precios ni productos.

**Sistema:** Hallmark, tema Piste con el rojo de marca. Barlow Condensed 800 y Barlow. Bordes rectos, sin sombras, sin animación de entrada.

**Página:** hero con foto, cifras, productos, banda roja, proceso, índice de clientes, cotizador, contacto.
Cada foto real aparece una vez: img1 hero, img5 fútbol, img2 escuelas, img4 dotación. Las galerías solo listan fotos reales.
