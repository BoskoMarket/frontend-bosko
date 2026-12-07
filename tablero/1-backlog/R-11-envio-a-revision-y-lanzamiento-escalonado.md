---
id: R-11
titulo: Envío a revisión y lanzamiento escalonado
fase: R
dueno: FE
estado: backlog
depende: R-07, R-08, R-09, R-10
est: 5d
pantallas: 
---

## Objetivo
Enviar a ambas tiendas, responder a la revisión, lanzar por etapas y tener un rollback.

## Subtareas
- [ ] Checklist de envío completo
- [ ] Responder observaciones de revisión
- [ ] Lanzamiento escalonado
- [ ] Plan de rollback (OTA o versión anterior)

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
