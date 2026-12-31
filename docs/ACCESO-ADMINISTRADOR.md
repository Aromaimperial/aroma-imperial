# Panel administrativo y módulo de catálogo

## Acceso
- Autenticación por correo electrónico/contraseña con Firebase Authentication.
- Verificación obligatoria del documento `staff/{uid}`, `active: true` y rol autorizado.
- Sin registro público de administradores.

## Módulo de catálogo implementado
- Lista documentos de `catalogProducts` y permite buscar por nombre.
- Crea y edita documentos con nombre, categoría, familia olfativa, descripción, rutas de imágenes y presentaciones de 50 ml / 30 ml.
- Los precios unitarios iniciales sugeridos son $40.000 para 50 ml y $25.000 para 30 ml; se pueden editar en cada ficha.
- Permite activar/desactivar productos sin borrar su historial.
- Los productos nuevos se guardan con `published: false`; no se publican automáticamente.
- El módulo requiere rol `owner`, `admin`, `manager` o `catalog_editor`.
- No escribe existencias, costos, proveedores, ventas ni movimientos de inventario.
- No sube archivos de imagen: conserva rutas de archivos ya alojados en el sitio.

## Seguridad y estado
- Las escrituras se realizan con Firebase Web SDK y quedan sujetas a `firestore.rules`.
- El documento de personal se consulta antes de mostrar el panel.
- Este código está en la rama de pruebas `integracion-firebase-admin`; no está desplegado ni probado contra Firebase desde este entorno.
- Antes de usar datos reales, validar reglas, permisos, errores de autenticación y documentos de prueba.
- No abrir reglas de Firestore ni almacenar claves privadas en GitHub.
- No publicar productos ni migrar los 95 registros del preview hasta revisar el catálogo y comprobar la conexión.
