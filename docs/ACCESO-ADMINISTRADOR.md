# Acceso privado inicial del administrador

## Archivos
- `admin/index.html`: formulario de acceso.
- `admin/admin.js`: autenticación por correo/contraseña y verificación del documento `staff/{uid}`.
- `admin/admin.css`: presentación adaptable móvil/escritorio.

## Qué hace y qué no hace
- No ofrece registro público ni creación de administradores.
- Inicia sesión mediante Firebase Authentication.
- Después de autenticar, exige que exista `staff/{uid}`, con `active:true` y un rol permitido.
- No lee ni modifica inventario, ventas, costos, clientes ni compras.
- No crea el primer propietario y no concede permisos por sí mismo.
- No se ha desplegado ni probado contra el proyecto Firebase.

## Configuración manual necesaria antes de probar
1. En Firebase Console, abrir Authentication y habilitar el proveedor Correo electrónico/Contraseña.
2. En Authentication > Settings > Authorized domains, confirmar que esté autorizado el dominio de GitHub Pages usado por la tienda (normalmente `aromaimperial.github.io`).
3. Crear la cuenta del propietario en Authentication > Users con un correo controlado por el negocio. No compartir la contraseña en chats.
4. Copiar el UID de esa cuenta y, desde Firebase Console (interfaz administrativa), crear `staff/{UID}` en Firestore con campos:
   - `active`: boolean `true`
   - `role`: string `owner`
   - `displayName`: string con el nombre que se mostrará
   - `createdAt`: timestamp
   - `updatedAt`: timestamp
5. No crear un documento `staff` para otras personas hasta definir sus permisos.

La primera asignación se realiza desde Firebase Console porque las reglas impiden que una persona sin rol se autoasigne permisos. No relajar las reglas para resolver este paso.

## URL prevista después de publicar
`https://aromaimperial.github.io/aroma-imperial/admin/`

La URL solo estará disponible públicamente después de que se publique esta rama; aun así, la autenticación y el documento de personal autorizado son obligatorios. La URL no es una medida de seguridad por sí sola.

## Antes de habilitar módulos
- Validar reglas con Firebase Emulator Suite o Rules Playground.
- Revisar protección de sesiones y errores de Authentication.
- Implementar operaciones administrativas con permisos mínimos.
- No almacenar claves privadas ni credenciales de cuentas de servicio en el repositorio.
- La configuración web Firebase es identificadora; las reglas de Firestore y Authentication son la barrera de seguridad.
- Revisar la disponibilidad y los costos de cada servicio antes de habilitarlo; no cambiar a Blaze sin autorización expresa.
