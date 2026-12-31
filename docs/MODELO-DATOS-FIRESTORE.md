# Modelo de datos Firestore — Aroma Imperial

## Objetivo
Definir una estructura estable para migrar el catálogo actual y habilitar el panel privado. Este documento no crea colecciones ni escribe datos en Firebase.

## 1. Catálogo público: `catalogProducts/{productId}`
Usar un ID estable (slug normalizado, no el nombre visible como clave mutable).

Campos sugeridos:
- `name`: string, nombre visible.
- `brand`: string|null, marca de la fragancia original cuando aplique.
- `category`: `Hombre` | `Mujer` | `Unisex`.
- `family`: string, familia olfativa validada.
- `notes`: string, descripción pública validada.
- `olfactoryProfile`: map opcional con `top`, `heart`, `base` y/o `accords`.
- `images.cardPath`, `images.olfactoryPath`: rutas de Storage o URLs públicas controladas.
- `presentations`: array de mapas con `sizeMl`, `unitPrice`, `active`.
- `published`, `active`: boolean.
- `sortOrder`: number.
- `createdAt`, `updatedAt`: timestamp.

No guardar aquí costo, proveedor, margen, compras ni datos personales.

## 2. Precio y promociones públicas
Colección `publicSettings/pricing`:
- `currency`: `COP`.
- `unitPrices`: mapa: `50: 40000`, `30: 25000`.
- `promotions50`: mapa de cantidades 1 a 6 con total: 40000, 70000, 100000, 130000, 160000, 200000.
- `promotions30`: mapa con 1:25000, 2:50000, 3:60000.
- `updatedAt`: timestamp.

El cliente web solo podrá leer esta configuración publicada; los cambios se gestionan desde el panel autorizado. El cálculo del total debe validarse de nuevo al registrar una venta, nunca confiar únicamente en el navegador.

## 3. Disponibilidad pública
Colección `publicAvailability/{productPresentationId}`:
- `productId`, `sizeMl`.
- `available`: boolean o estado `available` / `unavailable`.
- `updatedAt`.

No publicar costos, cantidades exactas de lotes ni datos de proveedores. Si se decide mostrar unidades exactas, hacerlo solo tras evaluar el impacto comercial y las reglas.

## 4. Inventario privado
`productLots/{lotId}`:
- `productId`, `sizeMl`, `supplierId`, `purchaseId`.
- `receivedAt`, `fifoSequence`.
- `qtyReceived`, `qtyRemaining`.
- `unitCost`, `allocatedExpenses`, `landedUnitCost`.
- `createdBy`, `createdAt`.

`inventoryBalances/{productPresentationId}`:
- `productId`, `sizeMl`, `qtyOnHand`, `updatedAt`.
Este saldo es privado y se actualiza en la misma operación que los lotes.

`inventoryMovements/{movementId}`:
- `type`: `purchase_receipt` | `sale` | `adjustment` | `return`.
- `productId`, `sizeMl`, `quantity`, `lotAllocations`.
- `reason`, `actorUid`, `createdAt`, `referenceId`.

## 5. Compras, ventas y caja
- `purchases/{purchaseId}`: proveedor, fecha, líneas recibidas, costos y estado.
- `suppliers/{supplierId}`: datos de contacto y condiciones privadas.
- `sales/{saleId}`: líneas, cantidades, precio cobrado, descuentos, total, canal, medio de pago, cliente opcional, estado y asignación FIFO por lote.
- `cashSessions/{sessionId}`: apertura, responsable, saldo inicial, cierre y diferencias.
- `cashMovements/{movementId}`: ingreso/egreso y referencia.
- `expenses/{expenseId}`: categoría, valor, fecha, soporte y responsable.
- `customers/{customerId}`: datos mínimos necesarios y consentimiento/uso permitido.

## 6. Identidad y permisos
- `staff/{uid}`: `active`, `role`, `displayName`, `createdAt`, `updatedAt`.
- Los roles no se autoasignan desde el navegador. La primera cuenta propietaria se provisiona por un procedimiento controlado, nunca mediante registro público.
- Separar perfil de autenticación (`users`) de autorización (`staff`).

## 7. Reglas de integridad
1. Un producto y una presentación deben tener identificadores estables.
2. Una recepción crea lotes y movimientos; no edita el historial anterior.
3. Una venta asigna cantidades a lotes en orden FIFO (más antiguo primero).
4. La venta, el saldo, los lotes y el movimiento se actualizan atómicamente.
5. Rechazar ventas si el saldo disponible no alcanza.
6. Devoluciones y ajustes generan movimientos compensatorios auditables; no borrar movimientos históricos.
7. Guardar el precio real cobrado en cada venta para conservar el historial aunque cambien las promociones.
8. Los documentos públicos son proyecciones separadas; nunca copiar campos privados a ellos.

## 8. Hallazgos del catálogo actual
- El catálogo actual mantiene el arreglo `PRODUCTS` dentro de `script.js`; aún no lee productos desde Firestore.
- Cada producto ya tiene `name`, `category`, `family`, `notes`, `image` y `olfactoryImage`, por lo que se puede preparar una migración controlada de esos campos.
- El cálculo de promoción para seis unidades de 50 ml en el script actual devuelve $200.000 por grupo de seis. La tarifa vigente definida para esta integración es $200.000 por cada grupo de seis unidades. No se modifica el archivo público en esta etapa; debe corregirse y probarse antes de habilitar la lectura de precios desde Firestore.
- El catálogo muestra presentaciones de 50 ml y 30 ml, pero el inventario futuro debe separar existencias por presentación y lote.

## 9. Secuencia de implementación
1. Validar este modelo y las reglas con Firebase Emulator Suite o Rules Playground.
2. Preparar un script de importación que genere documentos de catálogo desde el arreglo actual, sin ejecutarlo contra producción.
3. Configurar Firebase Authentication y alta controlada del propietario.
4. Conectar catálogo en modo lectura con fallback temporal al catálogo estático.
5. Construir panel privado y operaciones de inventario/ventas; probar FIFO y concurrencia antes de permitir ventas reales.
