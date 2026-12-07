---
id: V-06
titulo: Notificaciones push de punta a punta
fase: V
dueno: FE
estado: backlog
depende: V-04, V-11
est: 2d
pantallas: 
---

## Objetivo
Registro de token, primer plano, toque que abre la pantalla correcta, insignias y arranque en frío desde un push de chat.

## Subtareas
- [ ] Registro y borrado del token al salir
- [ ] Aviso con la app abierta y cerrada
- [ ] El toque abre la pantalla correcta (orden, chat)
- [ ] Insignias y conteos
- [ ] new_message trae orderId (BR09); si no, anotarlo para el backend (tarjeta C-04 del backend)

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
