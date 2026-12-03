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

## Lista enlazada vs. arreglo

| Operación | ListaEnlazada (cabeza y cola) | Arreglo | Por qué |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado | Lista: usa `cola`. Arreglo: `push` agrega sin mover nada, salvo cuando debe crecer. |
| Agregar al inicio | O(1) | O(n) | Lista: solo reasigna `cabeza`. Arreglo: hay que correr todos los elementos una posición. |
| Acceder a la atención número k | O(k), es decir O(n) | O(1) | Lista: hay que avanzar k nodos desde la cabeza. Arreglo: acceso directo por índice. |
| Buscar | O(n) | O(n) | Ambos revisan elemento por elemento en el peor caso. |
| Eliminar la primera | O(1) | O(n) | Lista: `cabeza = cabeza.siguiente`. Arreglo: `shift` corre todos los elementos. |

Conclusión: la lista gana cuando se inserta o elimina en los extremos (inicio), y el arreglo gana cuando se necesita acceso por posición. Para un historial que crece al final y se recorre completo, ambas sirven; la lista pierde solo si se consulta

=== COLA DE LA SALA DE ESPERA ===

Cola vacía:
  frente → null     final → null

Encolar Lola:
  frente → [Lola|null] ← final          (frente y final: el mismo nodo)

Encolar Toby:
  frente → [Lola]─▶[Toby|null] ← final
  Cambian: Lola.siguiente = Toby, final = Toby

Encolar Mía:
  frente → [Lola]─▶[Toby]─▶[Mía|null] ← final
  Cambian: Toby.siguiente = Mía, final = Mía

Desencolar una vez (sale Lola, la primera en llegar):
  frente → [Toby]─▶[Mía|null] ← final
  Cambia: frente = Lola.siguiente   (final no cambia)

Si se desencola hasta vaciar:
  al sacar al último, frente queda en null, y por eso final también
  debe pasar a null. Si no, final apuntaría a un nodo que ya no existe.

  ## Medición con 100.000 turnos

| Operación | Cola (nodos) | Arreglo |
|---|---|---|
| Encolar 4.309  | ___ ms | ___ ms (push) |
| Desencolar 1.779 | ___ ms | ___ ms (shift) |

Inicio	Atiende	Tipo	Llegó	Espera	Quién esperaba en ese momento
8:00	Toby	General	8:00	0	Solo Toby; Max llega recién a las 8:05
8:20  Luna  Urgencia  8:10  10  Max (G), Luna (U), Simón (G): gana la urgencia |
8:40	Kira	Urgencia	8:25	15	Max, Simón, Kira (U), Nala (G): gana la urgencia
9:00	Rocky	Urgencia	9:00	0	Max, Simón, Nala y Rocky, que llega justo a las 9:00
9:20	Max	General	8:05	75	Sin urgencias; sale el primero en llegar
9:40	Simón	General	8:20	80	Simón y Nala; sale el primero en llegar
10:00	Nala	General	8:40	80	Solo Nala

## Trazas

Paso	          Operación	          Historial	                Pila deshacer	                 Pila rehacer
0	                (inicio)	            [ ]	                      [  ]	                           [ ]
1	                agregar A	            [A]	                      [agregar A]	                     [ ]
2	                agregar B	           [A, B]	               [agregar B, agregar A]	               [ ]
3	                eliminar A	          [B]	             [eliminar A, agregar B, agregar A]	       [ ]
4	                deshacer	           [A, B]	              [agregar B, agregar A]	            [eliminar A]
5	                deshacer	            [A]	                    [agregar A]	             [agregar B, eliminar A]
6	                rehacer	             [A, B]	              [agregar B, agregar A]	            [eliminar A]
7	                agregar C	          [A, B, C]	        [agregar C, agregar B, agregar A]	         [ ]
8	                rehacer	            [A, B, C]	        [agregar C, agregar B, agregar A]	         [ ]

### Discrepancia entre simulación y cálculo manual

- **Síntoma:** la prueba esperaba un promedio de urgencias de 15 min y el programa
  dio 8,33 min.
- **Hipótesis:** el programa tenía un error de prioridad o de reloj, o el cálculo
  manual tenía un error aritmético. Revisé las esperas una por una: Toby, Kira,
  Rocky, Max, Simón y Nala coincidían; Luna no (manual 30, programa 10).
- **Corrección:** Luna llegó a las 8:10 y fue atendida a las 8:20, o sea 10 min.
  El error estaba en la resta manual. Corregí la traza, el promedio y las pruebas.
- **Verificación:** el orden de atención, las horas de inicio y las otras seis
  esperas coincidían desde el principio.
