---
id: V-13
titulo: Bloqueo por versión mínima y modo mantenimiento
fase: V
dueno: FE
estado: backlog
depende: V-01
est: 1d
pantallas: 
---

## Objetivo
AppGate se probó con mocks. Probarlo con la configuración real del servidor.

## Subtareas
- [ ] minVersion mayor a la instalada
- [ ] maintenanceMode activo
- [ ] Servidor sin el endpoint (404): la app sigue normal
- [ ] Botón "Actualizar ahora" en iOS y Android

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
