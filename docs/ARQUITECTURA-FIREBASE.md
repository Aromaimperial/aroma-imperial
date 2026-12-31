# Arquitectura inicial de Aroma Imperial

## Estado
Esta configuración se incorpora únicamente a la rama de pruebas `integracion-firebase-admin`. No se despliega ni modifica GitHub Pages.

## Proyecto
- Firebase projectId: `aroma-imperial-d8237`
- Firestore: base `(default)`, región indicada por el propietario: `southamerica-west1`.
- Objetivo de costo: permanecer en Spark y no activar facturación sin autorización expresa.

## Colecciones previstas
- `catalogProducts`: ficha pública controlada por publicación; nombre, marca/referencia, presentación, precio, categoría, imágenes y perfil olfativo.
- `catalogCategories`: categorías visibles del catálogo.
- `staff`: roles internos por UID. Solo owner/admin podrán administrar estos documentos.
- `users`: perfil mínimo de cuenta, separado de los permisos.
- `productLots`: lotes recibidos, proveedor, costo unitario, costos atribuibles, fecha, cantidad recibida y saldo.
- `inventoryBalances`: existencias resumidas por producto/presentación.
- `inventoryMovements`: historial de entradas, salidas, ajustes y motivos.
- `purchases`, `suppliers`: compras y proveedores.
- `sales`: ventas y detalle de asignación FIFO a lotes.
- `cashSessions`, `cashMovements`, `expenses`: caja, ingresos, gastos y cierres.
- `customers`: datos privados de clientes.
- `reports`, `settings`, `auditLogs`: informes, configuración y trazabilidad.

## Roles iniciales
- `owner`: propietario con control total.
- `admin`: administración del sistema.
- `manager`: operación y reportes.
- `catalog_editor`: edición del catálogo.
- `cashier`: ventas, caja y clientes.
- `warehouse`: compras e inventario.

## Seguridad y límites deliberados
- El público solo puede leer productos activos y publicados y categorías publicadas.
- Los documentos de roles no se pueden crear ni elevar desde el cliente; deben provisionarse de forma controlada.
- Las colecciones operativas son privadas y, por ahora, las escrituras quedan bloqueadas.
- Las escrituras de ventas e inventario requieren diseñar una operación transaccional que descuente lotes FIFO sin permitir stock negativo ni dobles movimientos.
- Storage queda cerrado hasta definir rutas, permisos y límites de archivos.
- No hay despliegue automático configurado en este cambio.

## Próxima implementación
1. Validar reglas con el emulador/simulador antes de cualquier despliegue.
2. Definir y probar la transacción de recepción de compras y venta FIFO.
3. Configurar Authentication y provisionar el primer usuario owner de forma segura.
4. Conectar la interfaz administrativa y catálogo sin exponer costos ni datos privados.
