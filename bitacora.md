cabeza
  │
  ▼
┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│ dato: Vacunación     │   │ dato: Control peso   │   │ dato: Limpieza dental│
│ 02/02 Dra. Ríos      │   │ 15/03 Dr. Gómez      │   │ 20/05 Dra. Ríos      │
│ $85.000              │   │ $40.000              │   │ $150.000             │
│ siguiente: ●─────────┼──▶│ siguiente: ●─────────┼──▶│ siguiente: null      │
└──────────────────────┘   └──────────────────────┘   └──────────────────────┘

=== AGREGAR AL FINAL ===

Caso 1: lista vacía
  Antes:   cabeza → null    cola → null
  Después: cabeza → [A|null]   cola → [A|null]   (¡mismo nodo!)
  Cambian: cabeza, cola

Caso 2: un nodo
  Antes:   cabeza → [A|null]   cola → [A|null]
  Después: cabeza → [A|●]─▶[B|null] ← cola
  Cambian: A.siguiente = B, cola = B   (cabeza no cambia)

Caso 3: varios nodos
  Antes:   cabeza → [A]─▶[B]─▶[C|null] ← cola
  Después: cabeza → [A]─▶[B]─▶[C]─▶[D|null] ← cola
  Cambian: C.siguiente = D, cola = D   (cabeza no cambia)


=== AGREGAR AL INICIO ===

Caso 4: lista vacía
  Igual que el caso 1: cabeza y cola apuntan al nuevo nodo.

Caso 5: un nodo
  Antes:   cabeza → [A|null] ← cola
  Después: cabeza → [Z|●]─▶[A|null] ← cola
  Cambian: Z.siguiente = A, cabeza = Z   (cola no cambia)

Caso 6: varios nodos
  Antes:   cabeza → [A]─▶[B]─▶[C|null] ← cola
  Después: cabeza → [Z]─▶[A]─▶[B]─▶[C|null] ← cola
  Cambian: Z.siguiente = A, cabeza = Z   (cola no cambia)

Método	Complejidad	Por qué
agregarAlFinal	O(1)	Usa cola directamente; un número fijo de asignaciones
agregarAlInicio	O(1)	Solo reasigna cabeza y un enlace
recorrer	O(n)	Visita cada nodo una vez
aArreglo	O(n)	Llama a recorrer y agrega cada dato
estaVacia	O(1)	Compara cabeza con null
obtenerTamanio	O(1)	Devuelve el contador, no cuenta nodos

=== ELIMINAR LA CABEZA ===
  Antes:   cabeza → [A]─▶[B]─▶[C|null] ← cola
  Después: cabeza → [B]─▶[C|null] ← cola          (A queda fuera)
  Cambia:  cabeza = A.siguiente
  Si A era el único nodo: cabeza = null y cola = null

=== ELIMINAR UN NODO INTERMEDIO ===
  Antes:   cabeza → [A]─▶[B]─▶[C]─▶[D|null] ← cola
  Después: cabeza → [A]─▶[C]─▶[D|null] ← cola     (B queda fuera)
  Cambia:  anterior(A).siguiente = actual(B).siguiente
  cabeza y cola no cambian

=== ELIMINAR LA COLA ===
  Antes:   cabeza → [A]─▶[B]─▶[C|null] ← cola
  Después: cabeza → [A]─▶[B|null] ← cola          (C queda fuera)
  Cambia:  anterior(B).siguiente = null  y  cola = B
  Hay que llegar hasta B para saber quién es el penúltimo

Método	Complejidad	Por qué
buscar	O(n)	En el peor caso recorre todos los nodos
insertarDespuesDe	O(n)	Buscar es O(n); el enlace en sí es O(1)
eliminar	O(n)	Buscar es O(n); reenlazar es O(1)