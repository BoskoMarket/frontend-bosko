---
id: R-03
titulo: Errores en producción: Sentry configurado y con alertas
fase: R
dueno: FE
estado: backlog
depende: R-02
est: 2d
pantallas: 
---

## Objetivo
@sentry/react-native está en las dependencias; verificar que esté realmente inicializado, con DSN por entorno, mapas de código y sin datos personales.

## Subtareas
- [ ] Verificar la inicialización y el DSN por entorno
- [ ] Subir los source maps en cada build
- [ ] Filtrar PII y tokens
- [ ] Alerta a un canal que se mire
- [ ] Provocar un error de prueba y verlo llegar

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
