---
id: V-01
titulo: Primer build instalable en un dispositivo real, con dos cuentas de prueba
fase: V
dueno: FE
estado: backlog
depende: 
est: 2d
pantallas: 
---

## Objetivo
Riesgo #1 de STATUS.md: nada de lo que ve el usuario se ejecutó en un dispositivo; el APK de desarrollo se construyó pero nunca se corrió porque el emulador no arrancó en la máquina de build.

## Subtareas
- [ ] Construir el dev client o el build preview
- [ ] Instalarlo en un Android real (y un iPhone si hay)
- [ ] Crear dos cuentas de prueba: cliente y proveedor
- [ ] Dejar la receta en el README para repetirlo
- [ ] Revisar el resultado del build preview a942ecf0-5851-4fd4-9bae-a0c351a77d89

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

## Criterio de terminado
La app corre en un dispositivo real contra el backend y hay dos cuentas de prueba.

## Registro
