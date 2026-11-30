## MiniReto 1 — Nodo

Este proyecto representa un historial clínico veterinario utilizando nodos enlazados manualmente.

Se simula el historial de Lola, una gata de 4 años, con tres atenciones veterinarias.

### Estructura

```text
patitas-motor/
├── src/
│   └── Nodo.js
├── pruebas/
│   └── nodos.js
├── bitacora.md
└── README.md
```

### Ejecución

```bash
node pruebas/nodos.js
```

### Funcionalidades

- Crear nodos mediante una clase.
- Almacenar información de atenciones veterinarias.
- Enlazar nodos manualmente.
- Recorrer el historial con while.
- Calcular el costo total del historial.
- Simular la pérdida de un enlace.

### Historial de Lola

| Atención | Costo |
|---|---:|
| Vacunación | $85.000 |
| Control de peso | $40.000 |
| Limpieza dental | $150.000 |
| **Total** | **$275.000** |


Se implementó la clase `ListaEnlazada` con referencias a cabeza y cola, permitiendo insertar nodos al inicio y al final en tiempo constante.

### Funcionalidades

- Agregar al final: O(1).
- Agregar al inicio: O(1).
- Recorrer mediante callback.
- Convertir los datos a un arreglo.
- Consultar si la lista está vacía.
- Consultar el tamaño de la lista.


### Complejidad

| Método | Complejidad |
|---|---|
| agregarAlFinal | O(1) |
| agregarAlInicio | O(1) |
| recorrer | O(n) |
| aArreglo | O(n) |
| estaVacia | O(1) |
| obtenerTamanio | O(1) |

