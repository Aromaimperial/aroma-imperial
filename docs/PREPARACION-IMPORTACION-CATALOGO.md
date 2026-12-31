# Preparación de importación del catálogo

## Resultado de la extracción
Se generó `data/catalog-seed.preview.json` desde el arreglo `PRODUCTS` de `script.js` en la rama `integracion-firebase-admin`.

- 95 productos.
- 39 rutas de imagen de producto encontradas y verificadas contra `assets/cards`.
- 38 rutas de fichas olfativas encontradas y verificadas contra `assets/olfactory`.
- 0 rutas de imagen faltantes.
- 0 nombres duplicados.
- Presentaciones previstas: 50 ml ($40.000) y 30 ml ($25.000).
- Promociones 50 ml: 1=$40.000, 2=$70.000, 3=$100.000, 4=$130.000, 5=$160.000, 6=$200.000.
- Promociones 30 ml: 1=$25.000, 2=$50.000, 3=$60.000.

## Estado de seguridad de la vista previa
Todos los productos se marcan con `published:false`. Esto evita que una futura importación de prueba los haga visibles automáticamente. El archivo incluye `status: PREVIEW_ONLY_NOT_IMPORTED` y no se ha enviado a Firebase.

## Consideraciones de imágenes
Los campos `images.cardPath` y `images.olfactoryPath` conservan rutas relativas al repositorio. Antes de mostrar el catálogo desde Firestore, se debe decidir si las imágenes seguirán sirviéndose desde GitHub Pages o se migrarán a Firebase Storage. No se debe asumir que las rutas relativas actuales funcionarán como URLs de Storage.

## Pasos previos a una importación real
1. Revisar y aprobar el catálogo de vista previa.
2. Definir Authentication y crear de forma controlada la cuenta propietaria.
3. Elegir la estrategia de imágenes sin duplicar ni perder los archivos existentes.
4. Probar reglas y consultas con emulador o Rules Playground.
5. Importar primero en un entorno de prueba; no publicar automáticamente.
6. Validar precios, promociones, categorías, fichas e imágenes antes de habilitar el catálogo dinámico.

## Límite de esta etapa
No se creó ninguna colección, documento, usuario ni archivo en Firebase. No se desplegaron reglas ni se modificó el catálogo de producción.
