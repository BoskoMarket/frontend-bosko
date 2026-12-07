---
id: P-10
titulo: Limpieza: código muerto y solicitudes innecesarias
fase: P
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
STATUS.md lista código sin importadores (HeroCarousel, OffersGrid, TopCarousel, servicesUser/components/ProviderProfile, constants/serviceProviders.ts), PAYMENTS_MODE = "mock" que no usa nadie, y DeleteAccountScreen pide /plans/my-plan aunque los pagos están apagados.

## Subtareas
- [ ] Borrar lo que no tiene importadores
- [ ] Quitar PAYMENTS_MODE
- [ ] Evitar la solicitud a /plans/my-plan con pagos apagados
- [ ] Tests y lint siguen verdes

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
