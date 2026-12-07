# El tablero de tareas

El trabajo pendiente hasta terminar la app vive en `tablero/`: una tarjeta por archivo, en una carpeta por estado
(`1-backlog` → `2-en-curso` → `3-revision` → `4-hecho`). `tablero/TABLERO.md` y `tablero/index.html` se generan solos.

## Comandos

```
node scripts/board.mjs next                 # tarjetas listas (dependencias en Hecho)
node scripts/board.mjs list --estado backlog   # todas, incluidas las bloqueadas
node scripts/board.mjs show ID              # una tarjeta con sus casillas numeradas
node scripts/board.mjs start ID             # backlog → en curso
node scripts/board.mjs check ID N [N ...]   # marcar casillas (solo con evidencia)
node scripts/board.mjs review ID            # en curso → revisión
node scripts/board.mjs done ID --nota "..." # revisión → hecho (todas las casillas, CI en verde)
node scripts/board.mjs validate             # lo corre el CI
node scripts/board.mjs build                # regenera TABLERO.md e index.html
```

## Reglas

1. No se hace trabajo que no esté en una tarjeta; si falta, se crea con `new` o se agregan subtareas.
2. Una casilla se marca **solo con evidencia**: código, prueba que pasa, documento, o una prueba en dispositivo anotada en el Registro.
3. Una tarjeta llega a Hecho con **todas** las casillas marcadas, habiendo pasado por Revisión y con el CI en verde.
4. Las tarjetas de la fase **D** son decisiones: bloquean a otras (campo `depende`) y se cierran registrando la decisión.
5. El ID de la tarjeta va en el alcance del commit: `feat(ID): ...` (por ejemplo `fix(R-04): ...`).
6. No se mueven los archivos de `tablero/` a mano.

## Dueños

- `FE`
- `BE`
- `P`
- `FB`

El dueño es una referencia, no un candado: cualquiera puede tomar cualquier tarjeta con `take`.
