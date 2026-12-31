# Acceso privado inicial del administrador

## Archivos
- `admin/index.html`: formulario de acceso y estructura visual inicial del panel.
- `admin/admin.js`: autenticación por correo/contraseña y verificación del documento `staff/{uid}`.
- `admin/admin.css`: presentación adaptable a móvil y escritorio.

## Qué hace y qué no hace
- No ofrece registro público ni creación de administradores.
- Inicia sesión mediante Firebase Authentication.
- Después de autenticar, exige que exista `staff/{uid}`, con `active:true` y un rol permitido.
- Muestra una estructura inicial de módulos, identificados expresamente como "En preparación".
- No lee ni modifica inventario, ventas, costos, clientes ni compras.
- No crea el primer propietario y no concede permisos por sí mismo.
- No se ha desplegado ni probado contra el proyecto Firebase.

## Configuración manual realizada
1. Habilitar el proveedor Correo electrónico/Contraseña en Firebase Authentication.
2. Agregar `aromaimperial.github.io` a los dominios autorizados.
3. Crear la cuenta del propietario en Authentication y conservar su contraseña de forma privada.
4. Crear desde Firebase Console el documento `staff/{UID}` con `active: true`, `role: owner` y el correo de la cuenta.

La primera asignación se realiza desde Firebase Console porque las reglas impiden que una persona sin rol se autoasigne permisos. No relajar las reglas para resolver este paso.

## URL prevista después de publicar
`https://aromaimperial.github.io/aroma-imperial/admin/`

La URL solo estará disponible públicamente después de publicar esta rama. La autenticación y el documento de personal autorizado son obligatorios; la URL no es una medida de seguridad por sí sola.

## Antes de habilitar módulos
- Probar inicio de sesión y lectura de `staff/{uid}` desde el dominio autorizado.
- Validar reglas con Firebase Emulator Suite o Rules Playground.
- Implementar operaciones administrativas con permisos mínimos.
- No almacenar claves privadas ni credenciales de cuentas de servicio en el repositorio.
- La configuración web Firebase es identificadora; las reglas de Firestore y Authentication son la barrera de seguridad.
- Revisar disponibilidad y costos antes de habilitar servicios; no cambiar a Blaze sin autorización expresa.
