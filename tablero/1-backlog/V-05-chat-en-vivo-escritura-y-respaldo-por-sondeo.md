---
id: V-05
titulo: Chat en vivo, escritura y respaldo por sondeo
fase: V
dueno: FE
estado: backlog
depende: V-04
est: 2d
pantallas: 
---

## Objetivo
Socket, indicador de escritura y fallback nunca se probaron en dispositivo.

## Subtareas
- [ ] Mensajes en tiempo real entre dos dispositivos
- [ ] Indicador de escritura
- [ ] Cortar la red y comprobar el sondeo de respaldo
- [ ] Adjuntos: imagen, video, documento y audio
- [ ] Orden cerrada: campo oculto y rechazo del servidor (ORDER_CLOSED)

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
