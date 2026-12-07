// Configuración del tablero (scripts/board.mjs). Cambiar fases o dueños aquí, no en el código.
export default {
  "title": "Bosko · App móvil",
  "ref": "`docs/TABLERO.md`",
  "logo": null,
  "owners": [
    "FE",
    "BE",
    "P",
    "FB"
  ],
  "phases": {
    "D": "Decisiones y bloqueos",
    "V": "V · Verificación en dispositivo",
    "P": "P · Producto pendiente",
    "R": "R · Publicación en tiendas"
  },
  "defaults": {
    "ui": {
      "Manejo de errores": [
        "Estados de carga, vacío y error visibles y probados",
        "Errores del servidor mapeados a mensajes claros (docs/frontend-error-contract.md)",
        "Sin conexión: comportamiento definido y probado"
      ],
      "Pruebas": [
        "Pruebas Jest o Testing Library de los estados principales; fallan sin el cambio",
        "Probado en dispositivo real Android e iOS, no solo en emulador",
        "Accesibilidad: etiquetas, tamaños de texto grandes y modo oscuro"
      ],
      "Seguridad": [
        "Entradas validadas antes de enviarse",
        "Sin tokens ni datos personales en logs ni reportes"
      ],
      "Documentación": [
        "docs/STATUS.md actualizado en el mismo PR"
      ]
    },
    "verify": {
      "Manejo de errores": [
        "Cada fallo encontrado queda como tarjeta o issue con pasos para reproducirlo"
      ],
      "Pruebas": [
        "Ejecutado en dispositivo real con las cuentas de prueba; resultado anotado en el Registro de la tarjeta"
      ],
      "Seguridad": [
        "Solo cuentas y datos de prueba; nunca datos reales de personas"
      ],
      "Documentación": [
        "docs/STATUS.md: el ítem pasa de \"no verificado\" a verificado, o queda como riesgo abierto"
      ]
    },
    "api": {
      "Manejo de errores": [
        "Errores con código estable según docs/error-response.contract.md; nada interno llega al cliente"
      ],
      "Pruebas": [
        "Prueba unitaria del caso de uso; falla sin el cambio",
        "Prueba de integración contra PostgreSQL o Redis reales si toca datos",
        "Prueba de autorización: usuario legítimo y atacante"
      ],
      "Seguridad": [
        "DTO validados con class-validator",
        "Sin PII ni secretos en logs"
      ],
      "Documentación": [
        "OpenAPI regenerado y docs/ al día en el mismo PR"
      ]
    },
    "db": {
      "Manejo de errores": [
        "Migración versionada (nunca editar una fusionada) con plan de rollback"
      ],
      "Pruebas": [
        "Migración aplicada desde una base vacía en el CI",
        "Prueba de integración del caso feliz y de cada error"
      ],
      "Seguridad": [
        "Índices y restricciones revisados",
        "Sin datos sensibles sin cifrar ni sin política de retención"
      ],
      "Documentación": [
        "Cambio de esquema y orden de despliegue anotados"
      ]
    },
    "infra": {
      "Manejo de errores": [
        "Fallos comunes y su solución documentados (runbook)"
      ],
      "Pruebas": [
        "Probado en staging antes de producción",
        "Rollback ensayado y documentado"
      ],
      "Seguridad": [
        "Sin secretos en el repositorio; credenciales por entorno",
        "Mínimo privilegio en accesos y puertos"
      ],
      "Documentación": [
        "Runbook o README con los comandos exactos"
      ]
    },
    "doc": {
      "Manejo de errores": [
        "No aplica: tarea de decisión o documento, sin código"
      ],
      "Pruebas": [
        "No aplica: tarea de decisión o documento, sin código"
      ],
      "Seguridad": [
        "No aplica: tarea de decisión o documento, sin código"
      ],
      "Documentación": [
        "Decisión registrada en docs/ y enlazada desde el documento afectado"
      ]
    }
  }
};
