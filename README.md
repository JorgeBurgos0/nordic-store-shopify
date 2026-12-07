# Nordic Store

Tienda de demostración basada en [Dawn 16.2.0](https://github.com/Shopify/dawn/releases/tag/v16.2.0), tema oficial de Shopify. El tema original está en `theme/` y conserva su licencia.

## Preparación

Se requieren Node.js 22.12 o superior, npm y Git 2.28 o superior. Instala Shopify CLI con `npm ci`.

1. Crea una [tienda de desarrollo gratuita](https://shopify.dev/docs/storefronts/themes/tools/development-stores) en el Dev Dashboard; opcionalmente, activa los datos de prueba.
2. Ejecuta `npm run dev -- --store nombre.myshopify.com` y completa la autenticación en el navegador. La cuenta debe tener acceso a la tienda y permiso para temas.
3. Abre `http://127.0.0.1:9292` en Chrome para previsualizar el tema.

Ejecuta `npm run check` para analizar el tema con Theme Check. La previsualización requiere una tienda de desarrollo y una sesión de Shopify.

Resultado inicial con Shopify CLI 5.2.2: 198 archivos inspeccionados, 0 errores y 27 advertencias en 24 archivos. Las advertencias pertenecen al tema base sin modificar.

El plugin oficial Shopify AI Toolkit para Codex se instala con `codex plugin add shopify@openai-curated`; reinicia Codex para cargarlo.

## Nordic Store

La portada usa la sección editable «Nordic: portada» y la sección de colección destacada de Dawn. La colección seleccionada es `nordic-hogar`.

1. Importa `data/nordic-products.csv` desde **Productos > Importar**. Los precios son ilustrativos y usan la moneda de la tienda. No selecciones la opción de sobrescribir productos existentes.
2. Comprueba que la colección **Nordic Hogar** exista, que su identificador sea `nordic-hogar` y que contenga los seis productos; si hace falta, créala o selecciónala en el editor del tema. Publica los productos en el canal Tienda online.
3. Agrega una imagen propia o con licencia apropiada a cada producto y selecciona una imagen de portada en el editor. Mientras no haya una imagen se muestra un marcador de posición.
4. En el editor del tema de desarrollo, verifica el enlace de la portada y selecciona la colección si Shopify no resolvió el identificador. No publiques el tema.

La cuadrícula y la compra rápida reutilizan Dawn. En el carrito, una mejora sobre su actualización Ajax anuncia la cantidad de artículos después de cambiar una línea, sin añadir otro controlador de eventos.
