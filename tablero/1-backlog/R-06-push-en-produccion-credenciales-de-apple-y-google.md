---
id: R-06
titulo: Push en producción: credenciales de Apple y Google
fase: R
dueno: FE
estado: backlog
depende: V-06, R-01
est: 2d
pantallas: 
---

## Objetivo
Las credenciales y la configuración de producción de push son distintas a las de desarrollo.

## Subtareas
- [ ] Clave de APNs y FCM cargadas
- [ ] Probar un push real con un build de producción
- [ ] Insignias y canales de Android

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
