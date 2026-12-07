---
id: P-02
titulo: Código de teléfono: enviar solo al completar 6 dígitos
fase: P
dueno: FE
estado: backlog
depende: 
est: 1d
pantallas: 
---

## Objetivo
No existe en VerifyPhoneScreen.tsx (G27).

## Subtareas
- [ ] Enviar al completar el sexto dígito
- [ ] Evitar doble envío
- [ ] Pegar el código completo
- [ ] Prueba del autoenvío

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
