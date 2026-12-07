---
id: P-13
titulo: Pagos y reels fuera de v1: confirmar que no se filtran
fase: P
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
FEATURES = { reels: false, payments: false }. Comprobar que ninguna ruta, enlace profundo ni solicitud los expone.

## Subtareas
- [ ] Probar enlaces profundos a checkout, planes y reels
- [ ] Comprobar que no se hacen solicitudes de pagos ni de reels
- [ ] Prueba automática que falle si un flag apagado deja una ruta accesible

## Manejo de errores
- [ ] Estados de carga, vacío y error visibles y probados
- [ ] Errores del servidor mapeados a mensajes claros (docs/frontend-error-contract.md)
- [ ] Sin conexión: comportamiento definido y probado

## Pruebas
- [ ] Pruebas Jest o Testing Library de los estados principales; fallan sin el cambio
- [ ] Probado en dispositivo real Android e iOS, no solo en emulador
- [ ] Accesibilidad: etiquetas, tamaños de texto grandes y modo oscuro

## Seguridad
- [ ] Entradas validadas antes de enviarse
- [ ] Sin tokens ni datos personales en logs ni reportes

## Documentación
- [ ] docs/STATUS.md actualizado en el mismo PR

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
