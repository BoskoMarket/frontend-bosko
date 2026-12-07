---
id: V-07
titulo: Eliminar cuenta y reactivarla
fase: V
dueno: FE
estado: backlog
depende: V-02
est: 1d
pantallas: 
---

## Objetivo
BR05 tiene contradicciones sin resolver y nadie lo probó contra producción.

## Subtareas
- [ ] Con una orden activa: bloqueo con lista (ACTIVE_ORDERS)
- [ ] Sin órdenes: eliminar con contraseña y con Google
- [ ] Volver a ingresar dentro de 30 días y ver si aparece "Reactivamos tu cuenta"
- [ ] Anotar cada diferencia con el contrato para el backend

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
