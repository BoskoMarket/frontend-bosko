---
id: V-10
titulo: Revisión visual en claro y oscuro de las pantallas migradas
fase: V
dueno: FE
estado: backlog
depende: V-01
est: 2d
pantallas: 
---

## Objetivo
Pendiente desde la migración al sistema de diseño (odd/archive/backlog-fixes.md, sección "Pendientes de verificar en dispositivo").

## Subtareas
- [ ] Recorrer cada pantalla en tema claro y oscuro
- [ ] Anotar contraste, cortes y desbordes
- [ ] Corregir lo que se encuentre o abrir tarjetas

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
