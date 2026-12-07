---
id: R-02
titulo: EAS: perfiles, firma, versiones y actualizaciones OTA
fase: R
dueno: FE
estado: backlog
depende: R-01
est: 2d
pantallas: 
---

## Objetivo
Perfiles development, preview y production con sus identificadores, credenciales, versionado y canal de actualizaciones.

## Subtareas
- [ ] Revisar eas.json y app.config.ts
- [ ] Credenciales y firma
- [ ] Política de versiones y de OTA
- [ ] Primer build de producción de prueba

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
