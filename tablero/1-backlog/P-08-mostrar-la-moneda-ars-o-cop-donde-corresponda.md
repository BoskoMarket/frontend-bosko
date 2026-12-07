---
id: P-08
titulo: Mostrar la moneda (ARS o COP) donde corresponda
fase: P
dueno: FE
estado: backlog
depende: D-02
est: 2d
pantallas: 
---

## Objetivo
Según D-02: precio con código de moneda y formato por país.

## Subtareas
- [ ] Formato de precio por país
- [ ] Código de moneda donde se decida
- [ ] Pruebas de formato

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
