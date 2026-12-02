const assert = require('assert');
const ListaEnlazada = require('../src/ListaEnlazada');

// Cuenta los nodos reales siguiendo los enlaces
function contarNodos(lista) {
    let n = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
        n++;
        actual = actual.siguiente;
    }
    return n;
}

// Verifica el estado completo de la lista
function verificar(lista, esperado) {
    assert.deepStrictEqual(lista.aArreglo(), esperado, 'orden incorrecto');
    assert.strictEqual(lista.tamanio, esperado.length, 'tamanio incorrecto');
    assert.strictEqual(lista.tamanio, contarNodos(lista), 'tamanio != nodos reales');
    assert.strictEqual(lista.obtenerTamanio(), esperado.length);
    assert.strictEqual(lista.estaVacia(), esperado.length === 0);

    if (esperado.length === 0) {
        assert.strictEqual(lista.cabeza, null);
        assert.strictEqual(lista.cola, null);
    } else {
        assert.strictEqual(lista.cabeza.dato, esperado[0], 'cabeza incorrecta');
        assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1], 'cola incorrecta');
        assert.strictEqual(lista.cola.siguiente, null, 'la cola debe apuntar a null');
    }
}

// Caso 1: agregar al final en lista vacía
let lista = new ListaEnlazada();
verificar(lista, []);
lista.agregarAlFinal(1);
verificar(lista, [1]);
assert.strictEqual(lista.cabeza, lista.cola, 'cabeza y cola deben ser el mismo nodo');
console.log('Caso 1 OK: final en lista vacía');

// Caso 2: agregar al final con un nodo
lista.agregarAlFinal(2);
verificar(lista, [1, 2]);
console.log('Caso 2 OK: final con un nodo');

// Caso 3: agregar al final con varios nodos
lista.agregarAlFinal(3);
lista.agregarAlFinal(4);
verificar(lista, [1, 2, 3, 4]);
console.log('Caso 3 OK: final con varios nodos');

// Caso 4: agregar al inicio en lista vacía
lista = new ListaEnlazada();
lista.agregarAlInicio(10);
verificar(lista, [10]);
assert.strictEqual(lista.cabeza, lista.cola, 'cabeza y cola deben ser el mismo nodo');
console.log('Caso 4 OK: inicio en lista vacía');

// Caso 5: agregar al inicio con un nodo
lista.agregarAlInicio(9);
verificar(lista, [9, 10]);
console.log('Caso 5 OK: inicio con un nodo');

// Caso 6: agregar al inicio con varios nodos
lista.agregarAlInicio(8);
lista.agregarAlInicio(7);
verificar(lista, [7, 8, 9, 10]);
console.log('Caso 6 OK: inicio con varios nodos');

// Mezcla: inicio y final juntos
lista.agregarAlFinal(11);
lista.agregarAlInicio(6);
verificar(lista, [6, 7, 8, 9, 10, 11]);
console.log('Mezcla OK');

// recorrer con callback
const vistos = [];
lista.recorrer((d) => vistos.push(d * 2));
assert.deepStrictEqual(vistos, [12, 14, 16, 18, 20, 22]);
console.log('recorrer OK');

console.log('\nTodas las pruebas pasaron');