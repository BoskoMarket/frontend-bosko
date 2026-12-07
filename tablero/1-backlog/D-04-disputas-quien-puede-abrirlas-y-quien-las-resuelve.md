---
id: D-04
titulo: Disputas: quién puede abrirlas y quién las resuelve
fase: D
dueno: P
estado: backlog
depende: 
est: 2d
pantallas: 
---

## Objetivo
El PRD (#5) dice que solo el cliente puede disputar desde awaiting_confirmation; el código lo deja abierto (orderActions.ts). Además la documentación se contradice: una nota dice que la API no puede resolver una disputa de prueba y el PRD dice que soporte usa POST /admin/orders/:id/resolve.

## Subtareas
- [ ] Decidir si el proveedor puede abrir disputa y desde qué estados
- [ ] Confirmar con el backend cómo resuelve soporte y en cuánto tiempo
- [ ] Definir qué ve cada parte mientras la disputa está abierta
- [ ] Registrar la decisión (comparte tarjeta con D-03 del backend)

## Manejo de errores
- [x] No aplica: tarea de decisión o documento, sin código

## Pruebas
- [x] No aplica: tarea de decisión o documento, sin código

## Seguridad
- [x] No aplica: tarea de decisión o documento, sin código

## Documentación
- [ ] Decisión registrada en docs/ y enlazada desde el documento afectado

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
