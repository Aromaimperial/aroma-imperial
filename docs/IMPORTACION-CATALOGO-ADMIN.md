# Importación segura del catálogo inicial

## Estado

Esta función está preparada en la rama `integracion-firebase-admin`. No se ha desplegado y no ha escrito datos en Firebase.

## Qué hace

1. Lee `data/catalog-seed.preview.json` desde el mismo sitio web.
2. Comprueba la versión del archivo, que contenga las 95 referencias previstas y que los identificadores sean únicos.
3. Compara los identificadores con los documentos de `catalogProducts`.
4. Solicita confirmación mostrando cuántos documentos se crearían, cuántos se omitirían y cuántos carecen de imágenes.
5. Usa una transacción de Firestore para volver a comprobar los 95 identificadores y crear solamente los documentos que todavía no existan.

## Protecciones

- Solo los roles `owner` y `admin` ven el botón de importación.
- Los documentos nuevos se guardan con `published: false` y `active: true`.
- Los documentos que ya existan se omiten: no se actualizan ni se reemplazan.
- No elimina documentos.
- No publica productos.
- No carga imágenes ni inventa fichas olfativas.
- Los precios promocionales del archivo seed no se importan como datos de producto; se conservan como configuración separada para una etapa posterior.
- Si la transacción falla, Firestore no aplica parcialmente los cambios de esa transacción.

## Antes de usarla

1. Publicar primero la versión del panel que contiene esta función, únicamente después de autorizar el despliegue.
2. Confirmar que las reglas de Firestore estén desplegadas y permitan al usuario activo con rol `owner` leer y crear documentos en `catalogProducts`.
3. Iniciar sesión en el panel con la cuenta propietaria.
4. Abrir Catálogo y pulsar **Importar catálogo inicial**.
5. Leer el resumen y confirmar solo si las cantidades son las esperadas.

Si aparece `permission-denied`, detenerse y revisar las reglas; no intentar cambiar permisos a ciegas.

## Verificación posterior

El panel debe mostrar los productos creados y todos deben aparecer como borradores. Revisar imágenes, fichas olfativas, familias y nombres antes de publicar cualquier referencia. La importación no cambia el catálogo público actual ni lo conecta automáticamente a Firestore.
