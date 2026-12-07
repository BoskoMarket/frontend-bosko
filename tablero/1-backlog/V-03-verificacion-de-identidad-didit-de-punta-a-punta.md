---
id: V-03
titulo: Verificación de identidad (Didit) de punta a punta
fase: V
dueno: FE
estado: backlog
depende: V-01, D-03
est: 2d
pantallas: 
---

## Objetivo
La captura de Didit y sus estados no se probaron desde la app.

## Subtareas
- [ ] Captura completa de documento y selfie
- [ ] Estados: pendiente, aprobado, rechazado
- [ ] Reintentos y agotamiento (máximo 3) con botón de soporte
- [ ] Documento no soportado en el país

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
