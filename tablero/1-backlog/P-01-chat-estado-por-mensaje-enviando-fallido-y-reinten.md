---
id: P-01
titulo: Chat: estado por mensaje (enviando, fallido) y reintento
fase: P
dueno: FE
estado: backlog
depende: V-05
est: 3d
pantallas: 
---

## Objetivo
El PRD 5.7 lo promete y ChatScreen no lo tiene: un adjunto que falla se pierde y no hay progreso ni cancelación (G63, G64).

## Subtareas
- [ ] Estados: enviando, enviado, fallido
- [ ] Reintentar un mensaje fallido
- [ ] No perder el adjunto cuando falla la subida
- [ ] Progreso y cancelar la subida
- [ ] Pruebas de cada estado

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
