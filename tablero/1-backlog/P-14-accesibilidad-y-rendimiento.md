---
id: P-14
titulo: Accesibilidad y rendimiento
fase: P
dueno: FE
estado: backlog
depende: V-01
est: 3d
pantallas: 
---

## Objetivo
Lector de pantalla, texto grande, y fluidez en listas largas en un Android de gama media.

## Subtareas
- [ ] TalkBack y VoiceOver en los flujos principales
- [ ] Texto grande sin cortes
- [ ] Medir listas y chat con muchos mensajes
- [ ] Corregir o abrir tarjetas

## Manejo de errores
- [ ] Cada fallo encontrado queda como tarjeta o issue con pasos para reproducirlo

## Pruebas
- [ ] Ejecutado en dispositivo real con las cuentas de prueba; resultado anotado en el Registro de la tarjeta

## Seguridad
- [ ] Solo cuentas y datos de prueba; nunca datos reales de personas

## Documentación
- [ ] docs/STATUS.md: el ítem pasa de "no verificado" a verificado, o queda como riesgo abierto

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
