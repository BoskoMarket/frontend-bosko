---
id: V-09
titulo: Reportes, bloqueo y suspensión
fase: V
dueno: FE
estado: backlog
depende: V-04
est: 1d
pantallas: 
---

## Objetivo
Los cuatro puntos de entrada de reportes (BR03) y el comportamiento de bloqueo y suspensión del PRD.

## Subtareas
- [ ] Reportar usuario desde chat y desde perfil
- [ ] Reportar reseña
- [ ] Mensaje de "ya reportaste" (409)
- [ ] Usuario suspendido: qué ve
- [ ] Botón de soporte visible cuando corresponde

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
