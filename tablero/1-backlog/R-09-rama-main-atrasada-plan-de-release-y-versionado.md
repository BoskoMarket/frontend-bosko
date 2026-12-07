---
id: R-09
titulo: Rama main atrasada: plan de release y versionado
fase: R
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
main está 360 commits detrás de dev (2026-11-24). Definir cómo se publica, versión y registro de cambios.

## Subtareas
- [ ] Plan para llevar dev a main
- [ ] Versionado semántico y registro de cambios
- [ ] Etiquetas de cada build publicado

## Manejo de errores
- [ ] Fallos comunes y su solución documentados (runbook)

## Pruebas
- [ ] Probado en staging antes de producción
- [ ] Rollback ensayado y documentado

## Seguridad
- [ ] Sin secretos en el repositorio; credenciales por entorno
- [ ] Mínimo privilegio en accesos y puertos

## Documentación
- [ ] Runbook o README con los comandos exactos

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
