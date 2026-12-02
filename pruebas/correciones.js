const assert = require('assert');
const ListaEnlazada = require('../src/ListaEnlazada');

function contarNodos(lista) {
    let n = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
        n++;
        actual = actual.siguiente;
    }
    return n;
}

function verificar(lista, esperado) {
    assert.deepStrictEqual(lista.aArreglo(), esperado, 'orden incorrecto');
    assert.strictEqual(lista.tamanio, esperado.length, 'tamanio incorrecto');
    assert.strictEqual(lista.tamanio, contarNodos(lista), 'tamanio != nodos reales');

    if (esperado.length === 0) {
        assert.strictEqual(lista.cabeza, null, 'cabeza debe ser null');
        assert.strictEqual(lista.cola, null, 'cola debe ser null');
    } else {
        assert.strictEqual(lista.cabeza.dato, esperado[0], 'cabeza incorrecta');
        assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1], 'cola incorrecta');
        assert.strictEqual(lista.cola.siguiente, null, 'cola.siguiente debe ser null');
    }
}

function crear(...datos) {
    const lista = new ListaEnlazada();
    datos.forEach((d) => lista.agregarAlFinal(d));
    return lista;
}

const es = (valor) => (dato) => dato === valor;

// Caso 1: eliminar en lista vacía
let lista = new ListaEnlazada();
assert.strictEqual(lista.eliminar(es(1)), null);
verificar(lista, []);
console.log('Caso 1 OK: eliminar en lista vacía');

// Caso 2: eliminar el único nodo
lista = crear(1);
assert.strictEqual(lista.eliminar(es(1)), 1);
verificar(lista, []);
console.log('Caso 2 OK: eliminar el único nodo');

// Caso 3: eliminar la cabeza
lista = crear(1, 2, 3);
assert.strictEqual(lista.eliminar(es(1)), 1);
verificar(lista, [2, 3]);
console.log('Caso 3 OK: eliminar la cabeza');

// Caso 4: eliminar la cola
lista = crear(1, 2, 3);
assert.strictEqual(lista.eliminar(es(3)), 3);
verificar(lista, [1, 2]);
console.log('Caso 4 OK: eliminar la cola');

// Caso 5: eliminar algo que no existe
lista = crear(1, 2, 3);
assert.strictEqual(lista.eliminar(es(99)), null);
verificar(lista, [1, 2, 3]);
console.log('Caso 5 OK: eliminar inexistente');

// Caso 6: insertar después de la cola
lista = crear(1, 2, 3);
assert.strictEqual(lista.insertarDespuesDe(es(3), 4), true);
verificar(lista, [1, 2, 3, 4]);
lista.agregarAlFinal(5); // la cola actualizada debe seguir funcionando
verificar(lista, [1, 2, 3, 4, 5]);
console.log('Caso 6 OK: insertar después de la cola');

// Extras: nodo intermedio, inserción intermedia, búsqueda
lista = crear(1, 2, 3, 4);
assert.strictEqual(lista.eliminar(es(2)), 2);
verificar(lista, [1, 3, 4]);

assert.strictEqual(lista.insertarDespuesDe(es(1), 2), true);
verificar(lista, [1, 2, 3, 4]);

assert.strictEqual(lista.insertarDespuesDe(es(99), 7), false);
verificar(lista, [1, 2, 3, 4]);

assert.strictEqual(lista.buscar((d) => d > 2), 3);
assert.strictEqual(lista.buscar(es(99)), null);
assert.strictEqual(new ListaEnlazada().buscar(es(1)), null);
console.log('Extras OK: intermedio, inserción intermedia y búsqueda');

// Escenario de Patitas: duplicado y atención olvidada
const historial = new ListaEnlazada();
const at = (fecha, motivo) => ({ fecha, motivo });
historial.agregarAlFinal(at('02/02', 'Vacunación'));
historial.agregarAlFinal(at('02/02', 'Vacunación')); // duplicada
historial.agregarAlFinal(at('20/05', 'Limpieza dental'));

historial.eliminar((a) => a.motivo === 'Vacunación'); // quita la primera copia
historial.insertarDespuesDe(
    (a) => a.motivo === 'Vacunación',
    at('15/03', 'Control de peso')
);

assert.deepStrictEqual(
    historial.aArreglo().map((a) => a.motivo),
    ['Vacunación', 'Control de peso', 'Limpieza dental']
);
assert.strictEqual(historial.obtenerTamanio(), 3);
const ultimaVacuna = historial.buscar((a) => a.motivo === 'Vacunación');
assert.strictEqual(ultimaVacuna.fecha, '02/02');
console.log('Escenario Patitas OK');

console.log('\nTodas las pruebas de correcciones pasaron');