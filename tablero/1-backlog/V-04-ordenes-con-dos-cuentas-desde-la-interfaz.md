---
id: V-04
titulo: Órdenes con dos cuentas, desde la interfaz
fase: V
dueno: FE
estado: backlog
depende: V-01, V-02
est: 2d
pantallas: 
---

## Objetivo
El flujo REST se verificó contra producción el 2026-11-23; la interfaz con dos usuarios no.

## Subtareas
- [ ] Crear, aceptar, iniciar y completar
- [ ] Confirmación del cliente (awaiting_confirmation)
- [ ] Rechazar y cancelar
- [ ] Abrir disputa y ver la tarjeta de cierre
- [ ] Badges y listas de ambos roles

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
