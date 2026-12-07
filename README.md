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

### Idiomas

Los textos fijos del carrito usan los archivos de idioma del tema. Los campos editables se traducen por separado en Shopify con Translate & Adapt. Comprueba primero el contenido y las traducciones existentes en el tema de desarrollo; esta guía no los modifica automáticamente.

El objetivo es español como idioma principal e inglés como secundario. Los valores editables locales están en español; agrega las traducciones inglesas con Translate & Adapt. Propuesta para el tema:

| Campo | Inglés | Español |
| --- | --- | --- |
| Marca | Nordic Store | Nordic Store |
| Anuncio | Simple things for a cozy home | Objetos sencillos para un hogar acogedor |
| Título de portada | A home that feels calm | Un hogar que se siente en calma |
| Descripción de portada | Simple, cozy pieces to enjoy every moment at home. | Objetos sencillos y acogedores para disfrutar cada momento en casa. |
| Botón de portada | Explore the collection | Explorar la colección |
| Título de colección destacada | Objects for your home | Objetos para tu hogar |
| Descripción de colección destacada | Everyday details, chosen to create welcoming spaces. | Detalles cotidianos, elegidos para crear espacios acogedores. |
| Productos recomendados | You may also like | También te puede gustar |
| Boletín del pie de página | Subscribe to our emails | Suscríbete a nuestros correos |

En Translate & Adapt revisa también las descripciones de los seis productos, la colección, los menús, los textos alternativos de imágenes y cualquier otro contenido creado en el administrador. Propuesta para sus títulos: Jarrón de cerámica → Ceramic vase; Lámpara de mesa → Table lamp; Manta suave → Soft throw; Taza de cerámica → Ceramic mug; Cojín decorativo → Decorative cushion; Bandeja de madera → Wooden tray. Mantén Nordic Store igual en ambos idiomas. El CSV ya contiene originales en español y es solo una plantilla inicial: no lo importes de nuevo sobre productos existentes.

Descripciones inglesas sugeridas, respectivamente: “A simple ceramic vase for flowers or dried branches.”; “A table lamp to create a cozy atmosphere.”; “A lightweight throw for relaxing moments.”; “A ceramic mug for enjoying a quiet break.”; “A soft-textured cushion to complement your space.”; “A wooden tray for organizing everyday objects.” Revisa el contenido real del administrador antes de aplicarlas.

Antes de cambiar el idioma predeterminado en **Configuración > Idiomas**, comprueba y exporta las traducciones existentes al español: Shopify indica que al convertirlo en idioma predeterminado se eliminan sus traducciones y estas no se convierten automáticamente en contenido original. Confirma que los originales de productos, colecciones y tema estén en español. Después cambia el predeterminado a español, añade nuevamente inglés si desaparece, publícalo y asígnalo al mercado correspondiente. Finalmente registra y revisa las traducciones al inglés con Translate & Adapt. Consulta [la guía oficial de Shopify](https://help.shopify.com/en/manual/international/languages/manage-languages).

Antes de sincronizar archivos con Shopify CLI, compara la configuración local con la del tema remoto y conserva cualquier cambio hecho en el editor. `shopify theme dev` puede reemplazar el tema de desarrollo con los archivos locales; no lo inicies sin reconciliar esos cambios. Revisa las traducciones guardadas después de cambiar el texto original, ya que Shopify puede marcarlas como desactualizadas.
