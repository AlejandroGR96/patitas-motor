# Patitas-motor

Motor de historial clínico para la clínica veterinaria Patitas. Representa cada historial como una lista enlazada de atenciones, de modo que agregar atenciones nuevas o antiguas sea inmediato.

## Como ejecutarlo

Requiere Node.js.

```bash
node src/reporte.js          # reporte de historiales (Lola, Toby y Mía)
node pruebas/nodos.js        # recorrido manual de nodos
node pruebas/lista.js        # pruebas de ListaEnlazada
node pruebas/correcciones.js # pruebas de buscar, insertar y eliminar
```

## Estructuras

- `Nodo`: guarda una atención (`dato`) y la referencia al siguiente nodo.
- `ListaEnlazada`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`. Inserta al inicio y al final en O(1), recorre, busca, inserta después de un nodo y elimina.
- `RegistroClinico`: guarda un historial (`ListaEnlazada`) por mascota en un `Map`.

## Estructura del proyecto

```
src/       Nodo, ListaEnlazada, RegistroClinico, datos y reporte
pruebas/   pruebas de cada estructura
bitacora.md  diagramas, casos borde, complejidades y comparación lista vs. arreglo
```

- `Recepcion`: dos colas (urgencias y generales); las urgencias se llaman primero.
- `simulacion`: simula la mañana del sábado y reporta esperas y promedios.

- `Pila`: pila LIFO con nodos (`tope`); apilar y desapilar en O(1).
- `Editor`: envuelve `RegistroClinico` y permite deshacer y rehacer con dos pilas.

- `catalogo`: catálogo de servicios anidado con funciones recursivas (`contarServicios`, `listarCatalogo`, `profundidad`).

- catalogo:búsqueda de servicios, rutas, precio de paquetes con descuento y filtro por rango de precios", y el comando node pruebas/busquedas.js.