---
id: V-02
titulo: Registro e ingreso: correo, Google y teléfono con código
fase: V
dueno: FE
estado: backlog
depende: V-01, V-11
est: 2d
pantallas: 
---

## Objetivo
Auth con Firebase y Google nunca se probó en dispositivo.

## Subtareas
- [ ] Registro y login con correo y contraseña
- [ ] Ingreso con Google
- [ ] Verificación de teléfono con código (Firebase)
- [ ] Recuperar contraseña
- [ ] Renovación de sesión al vencer el token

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
