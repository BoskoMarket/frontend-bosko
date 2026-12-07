---
id: V-11
titulo: Firebase: registrar los paquetes .dev y .preview
fase: V
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
google-services.json solo lista com.boskoapp.mobile, pero los perfiles de EAS development y preview agregan .dev y .preview. Sin eso, push, Google y el código por teléfono pueden fallar en esos builds.

## Subtareas
- [ ] Registrar com.boskoapp.mobile.dev y .preview en la consola de Firebase
- [ ] Actualizar google-services.json
- [ ] Confirmar que producción sigue funcionando
- [ ] Documentar el procedimiento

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
