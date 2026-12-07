# Nordic Store

Tienda demostrativa de decoración para el hogar, basada en [Dawn 16.2.0](https://github.com/Shopify/dawn/tree/v16.2.0), tema oficial de Shopify. El tema está en `theme/` y conserva su licencia en `theme/LICENSE.md`.

## Tecnologías y alcance

- Shopify, Liquid, JSON, HTML, CSS y JavaScript; Shopify CLI y Theme Check.
- Git y GitHub Actions para control de versiones y validación.
- **Dawn:** navegación, catálogo, tarjetas de producto, filtros, compra rápida, formulario de producto y carrito Ajax.
- **Nordic Store:** portada configurable en Liquid, snippet reutilizable para encabezados, ajustes de diseño y una mejora de accesibilidad en el anuncio de la cantidad de artículos.

La sección de colección destacada reutiliza Dawn y muestra productos reales de la colección seleccionada. El español es el idioma principal del proyecto.

## Preparación y ejecución

Requisitos: Node.js 22.12 o superior, npm, Git y acceso a una tienda de desarrollo de Shopify.

```bash
npm ci
npm run dev -- --store nombre.myshopify.com
```

Completa la autenticación y abre `http://127.0.0.1:9292`. Shopify CLI puede sincronizar y reemplazar archivos del tema de desarrollo: antes de iniciarlo, compara y reconcilia los cambios realizados en el editor. No uses el tema activo para desarrollar.

La tienda necesita los seis productos de hogar, imágenes y la colección **Nordic Hogar** seleccionada en el editor. `data/nordic-products.csv` es una plantilla inicial con precios ilustrativos: no lo importes nuevamente sobre productos existentes. La imagen de portada se selecciona en la sección «Nordic: portada».

## Carrito y Ajax API

Dawn usa la [Shopify Ajax Cart API](https://shopify.dev/docs/api/ajax/reference/cart) para actualizar líneas y recibe secciones renderizadas para refrescar la interfaz. Nordic Store reutiliza ese flujo y anuncia la cantidad de artículos mediante la región de estado existente. No agrega peticiones ni listeners al carrito.

## Validación e integración continua

```bash
npm run check -- --fail-level error
node --test tests/cart-announcement.test.cjs
```

El workflow `.github/workflows/theme-check.yml` instala las dependencias con `npm ci` y ejecuta ambos comandos en cada push y pull request. No despliega el tema ni utiliza credenciales. Theme Check falla ante errores; las advertencias se muestran en el registro sin deshabilitar reglas.

Resultados locales de la fase 3: Theme Check inspeccionó 200 archivos y reportó **0 errores y 27 advertencias**, igual que la línea base del tema. La prueba de Node verifica mensajes de cantidad y el tratamiento de un error en la región accesible usando un DOM simulado. Se comprobó la sintaxis de los scripts de carrito y formulario. Se revisó en código que la portada y las tarjetas usen imágenes con tamaños responsivos.

## Limitaciones y pruebas pendientes

El workflow todavía no se ha ejecutado en GitHub. La vista previa no estaba disponible en localhost durante la validación y la URL remota redirigió, por lo que no se verificaron en un navegador real la navegación, compra rápida, carrito Ajax, subtotales, eliminación, errores de red ni el anuncio con lector de pantalla. También quedan pendientes Lighthouse y la revisión visual en escritorio y móvil con Chromium y Firefox. No se han medido puntuaciones de rendimiento, accesibilidad, buenas prácticas ni SEO.

Para completar la revisión, abre el tema de desarrollo y prueba: inicio → colección → producto; compra rápida y añadir al carrito; cambiar cantidades y verificar subtotales; eliminar productos; revisar el anuncio accesible y simular un error de red. Repite las comprobaciones visuales en escritorio y móvil y ejecuta Lighthouse en una sesión con acceso a la tienda.
