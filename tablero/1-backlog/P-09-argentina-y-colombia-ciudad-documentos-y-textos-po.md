---
id: P-09
titulo: Argentina y Colombia: ciudad, documentos y textos por país
fase: P
dueno: FE
estado: backlog
depende: D-01, D-02, D-03
est: 4d
pantallas: 
---

## Objetivo
La app debe funcionar en dos países: elegir ciudad, KYC con los documentos del país y términos del país.

## Subtareas
- [ ] Selección de país y ciudad en el registro y en el perfil
- [ ] Documentos de KYC según el país
- [ ] Términos y privacidad según el país
- [ ] Pruebas con una cuenta de cada país

## Manejo de errores
- [ ] Estados de carga, vacío y error visibles y probados
- [ ] Errores del servidor mapeados a mensajes claros (docs/frontend-error-contract.md)
- [ ] Sin conexión: comportamiento definido y probado

## Pruebas
- [ ] Pruebas Jest o Testing Library de los estados principales; fallan sin el cambio
- [ ] Probado en dispositivo real Android e iOS, no solo en emulador
- [ ] Accesibilidad: etiquetas, tamaños de texto grandes y modo oscuro

## Seguridad
- [ ] Entradas validadas antes de enviarse
- [ ] Sin tokens ni datos personales en logs ni reportes

## Documentación
- [ ] docs/STATUS.md actualizado en el mismo PR

## Cierre
- [ ] CI en verde (lint, typecheck y pruebas)
- [ ] Documentación actualizada y enlazada en el PR

## Registro
