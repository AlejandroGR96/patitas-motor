# Bitácora — Patitas Motor
## MiniReto 1: El nodo

### Creación de la clase Nodo

Se creó la clase `Nodo` en `src/Nodo.js`.

Cada nodo contiene dos propiedades:

- `dato`: almacena la información de la atención veterinaria.
- `siguiente`: almacena la referencia al siguiente nodo o null si no existe otro.

### Historial clínico de Lola

Se crearon tres nodos:

| Fecha | Motivo | Veterinario | Costo |
|---|---|---|---:|
| 02/02 | Vacunación | Dra. Ríos | $85.000 |
| 15/03 | Control de peso | Dr. Gómez | $40.000 |
| 20/05 | Limpieza dental | Dra. Ríos | $150.000 |

### Diagrama de nodos

```text
cabeza
  |
  v
[Nodo 1: Vacunación | 85.000]
  |
  v
[Nodo 2: Control de peso | 40.000]
  |
  v
[Nodo 3: Limpieza dental | 150.000]
  |
  v
 null
```

Cada nodo contiene los datos de una atención y una referencia que permite llegar al siguiente.

### Recorrido del historial

Se utilizó un ciclo while con la condición `actual !== null`.

El recorrido inicia desde cabeza, imprime la información de cada nodo y avanza mediante `actual = actual.siguiente`.

No se utilizaron arreglos ni índices para recorrer el historial.

### Costo total

Se realizó un segundo recorrido para sumar el costo de cada atención.

- Vacunación: $85.000.
- Control de peso: $40.000.
- Limpieza dental: $150.000.

**Total: $275.000.**

### Experimento del enlace perdido

Se ejecutó la instrucción:

```javascript
nodo1.siguiente = null;
```

Esto desconectó el primer nodo del segundo.

El recorrido comenzó desde cabeza y solamente imprimió la vacunación, porque el siguiente del primer nodo era null.

Los nodos 2 y 3 dejaron de ser alcanzables desde la cabeza a través de la cadena, aunque los objetos seguían existiendo.

Este experimento demuestra que la pérdida de una referencia puede impedir el acceso al resto del historial.


La lista contiene tres propiedades:

cabeza: referencia al primer nodo.

cola: referencia al último nodo.

tamanio: cantidad de nodos almacenados.

Lista vacía

cabeza = null
cola = null
tamanio = 0

Agregar al final en una lista vacía

cabeza ──┐
         v
       [Nuevo] ──> null
         ^
cola ────┘

tamanio = 1

Se creó src/ListaEnlazada.js.

La clase implementa:

agregarAlFinal(dato)

agregarAlInicio(dato)

recorrer(callback)

aArreglo()

estaVacia()

obtenerTamanio()


Se creó pruebas/lista.js para comprobar los seis escenarios:

Agregar al final de una lista vacía.

Agregar al inicio de una lista vacía.

Agregar al final de una lista con un nodo.

Agregar al inicio de una lista con un nodo.

Agregar al final de una lista con varios nodos.

Agregar al inicio de una lista con varios nodos.

Se implementó recorrer(callback).

Esta función recibe otra función y la ejecuta para cada dato de la lista.

El callback permite reutilizar el recorrido para diferentes tareas, como imprimir datos, calcular totales o realizar análisis.
