# Preparación de importación del catálogo

## Resultado de la extracción
Se generó `data/catalog-seed.preview.json` desde el arreglo `PRODUCTS` de `script.js` en la rama `integracion-firebase-admin`.

- 95 productos.
- 39 productos tienen ruta de imagen de producto; 56 no tienen ruta registrada.
- 38 productos tienen ruta de ficha olfativa; 57 no tienen ruta registrada.
- 0 nombres duplicados en el archivo de vista previa.
- Presentaciones previstas: 50 ml ($40.000) y 30 ml ($25.000).
- Promociones 50 ml: 1=$40.000, 2=$70.000, 3=$100.000, 4=$130.000, 5=$160.000, 6=$200.000.
- Promociones 30 ml: 1=$25.000, 2=$50.000, 3=$60.000.

**Corrección de auditoría:** una versión anterior de este documento afirmaba que no había rutas de imagen faltantes. Esa afirmación era incorrecta. Los conteos anteriores se recalcularon directamente sobre `data/catalog-seed.preview.json`. La presencia de una ruta en el JSON no garantiza por sí sola que el archivo exista ni que cargue correctamente; se debe validar cada ruta antes de publicar.

## Estado de seguridad de la vista previa
Todos los productos se marcan con `published:false`. Esto evita que una futura importación los haga visibles automáticamente. El archivo incluye `status: PREVIEW_ONLY_NOT_IMPORTED` y no se ha importado a Firestore.

## Consideraciones de imágenes
Los campos `images.cardPath` y `images.olfactoryPath` conservan rutas relativas al repositorio. Antes de mostrar el catálogo desde Firestore, se debe decidir si las imágenes seguirán sirviéndose desde GitHub Pages o se migrarán a Firebase Storage. No se debe asumir que las rutas relativas actuales funcionarán como URLs de Storage.

Las referencias sin ruta de imagen o ficha olfativa deben completarse o aprobarse expresamente como referencias sin ese recurso. No se deben inventar imágenes ni fichas.

## Pasos previos a una importación real
1. Revisar y aprobar el catálogo de vista previa.
2. Confirmar el acceso de la cuenta propietaria al panel en una dirección de prueba independiente.
3. Elegir la estrategia de imágenes sin duplicar ni perder los archivos existentes.
4. Validar las reglas y consultas con emulador o Rules Playground.
5. Importar primero en un entorno de prueba; no publicar automáticamente.
6. Validar precios, promociones, categorías, fichas e imágenes antes de habilitar el catálogo dinámico.

## Límite de esta etapa
Este documento y el archivo de vista previa no importan datos a Firebase. No se debe considerar que el panel está desplegado ni que el acceso de propietario ha sido probado. La rama de trabajo y el PR siguen separados de la página pública de producción.
