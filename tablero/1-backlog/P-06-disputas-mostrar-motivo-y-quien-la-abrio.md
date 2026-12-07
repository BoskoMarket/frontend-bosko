---
id: P-06
titulo: Disputas: mostrar motivo y quién la abrió
fase: P
dueno: FE
estado: backlog
depende: D-04
est: 1d
pantallas: 
---

## Objetivo
GET /orders/:id no trae motivo ni quién abrió la disputa (B1); la tarjeta de cierre no puede mostrarlo. Requiere el campo en el backend (tarjeta C-03 del backend).

## Subtareas
- [ ] Mostrar motivo y quién la abrió
- [ ] Estado mientras soporte resuelve
- [ ] Mensaje cuando se resuelve
- [ ] Pruebas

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
