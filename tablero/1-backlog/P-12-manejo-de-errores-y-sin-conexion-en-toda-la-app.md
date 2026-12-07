---
id: P-12
titulo: Manejo de errores y sin conexión en toda la app
fase: P
dueno: FE
estado: backlog
depende: 
est: 3d
pantallas: 
---

## Objetivo
Revisar que cada pantalla tenga estado de error y sin red, que exista un manejador global de errores no capturados y que todo siga docs/frontend-error-contract.md.

## Subtareas
- [ ] Inventario de pantallas sin estado de error o sin red
- [ ] Manejador global de errores y promesas sin capturar
- [ ] Mensajes en español por cada código del contrato
- [ ] Pruebas de las pantallas faltantes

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
