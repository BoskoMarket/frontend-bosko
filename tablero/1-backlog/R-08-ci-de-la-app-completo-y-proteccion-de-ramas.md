---
id: R-08
titulo: CI de la app completo y protección de ramas
fase: R
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
Que cada PR corra lint, lint:ds, typecheck, contracts:check, pruebas y build:check.

## Subtareas
- [ ] Revisar qué corre hoy en .github/workflows
- [ ] Completar lo que falte
- [ ] Proteger dev y main exigiendo el CI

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
