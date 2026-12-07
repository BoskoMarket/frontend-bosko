---
id: V-08
titulo: Perfil y fotos: avatar, portada y servicios
fase: V
dueno: FE
estado: backlog
depende: V-01
est: 1d
pantallas: 
---

## Objetivo
Cierra tabs-profile-cover-android T2 (recorte de portada en Android) y local-profile-media T3 (avatar, portada y favorito).

## Subtareas
- [ ] Subir y quitar avatar
- [ ] Portada: recortar, confirmar y cancelar en Android
- [ ] Favorito reversible
- [ ] Foto de un servicio: ¿"Cambiar foto" reemplaza o agrega? (BR10)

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
