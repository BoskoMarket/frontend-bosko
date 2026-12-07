---
id: V-12
titulo: Cerrar los pedidos al backend: pasar BR01–BR06 y BR09 a ✅
fase: V
dueno: FE
estado: backlog
depende: V-05, V-06, V-07, V-08, V-09
est: 1d
pantallas: 
---

## Objetivo
Ningún pedido de odd/backend-requests.md está verificado desde la app. Esta tarjeta junta la evidencia de las demás V-xx.

## Subtareas
- [ ] Para cada BR entregado, anotar la prueba que lo cierra
- [ ] Actualizar el estado en backend-requests.md
- [ ] Lo que no cumpla el contrato, devolverlo al backend con pasos para reproducirlo

## Manejo de errores
- [ ] Cada fallo encontrado queda como tarjeta o issue con pasos para reproducirlo

## Pruebas
- [ ] Ejecutado en dispositivo real con las cuentas de prueba; resultado anotado en el Registro de la tarjeta

## Seguridad
- [ ] Solo cuentas y datos de prueba; nunca datos reales de personas

## Documentación
- [ ] docs/STATUS.md: el ítem pasa de "no verificado" a verificado, o queda como riesgo abierto

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
