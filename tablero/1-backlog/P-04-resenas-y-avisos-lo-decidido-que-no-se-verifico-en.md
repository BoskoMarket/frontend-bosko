---
id: P-04
titulo: Reseñas y avisos: lo decidido que no se verificó en el código
fase: P
dueno: FE
estado: backlog
depende: 
est: 3d
pantallas: 
---

## Objetivo
Comentario obligatorio, reseña editable, el proveedor califica al cliente (G101, G102) y deslizar para borrar avisos (G97): decididos pero sin verificar.

## Subtareas
- [ ] Revisar en el código cuáles existen
- [ ] Completar los que falten
- [ ] Pruebas por cada regla
- [ ] Actualizar el PRD si alguna decisión cambió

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
