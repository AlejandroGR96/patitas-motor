const assert = require('assert');
const Editor = require('../src/Editor');

const A = { motivo: 'A', fecha: '01/01', veterinario: 'Dra. Ríos', costo: 10000 };
const B = { motivo: 'B', fecha: '02/01', veterinario: 'Dr. Gómez', costo: 20000 };
const C = { motivo: 'C', fecha: '03/01', veterinario: 'Dra. Ríos', costo: 30000 };

const esA = (d) => d === A;

// Verifica historial, pilas y consistencia interna de la lista
function verificar(editor, historialEsperado, deshacerEsperado, rehacerEsperado) {
    const lista = editor.registro.obtenerHistorial('Lola');
    assert.deepStrictEqual(lista.aArreglo().map((d) => d.motivo), historialEsperado, 'historial');

    let nodos = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
        nodos++;
        actual = actual.siguiente;
    }
    assert.strictEqual(lista.tamanio, nodos, 'tamanio != nodos reales');
    if (nodos === 0) {
        assert.strictEqual(lista.cabeza, null);
        assert.strictEqual(lista.cola, null);
    } else {
        assert.strictEqual(lista.cola.dato.motivo, historialEsperado[nodos - 1], 'cola');
        assert.strictEqual(lista.cola.siguiente, null);
    }

    const estado = editor.estado();
    assert.deepStrictEqual(estado.deshacer, deshacerEsperado, 'pila deshacer');
    assert.deepStrictEqual(estado.rehacer, rehacerEsperado, 'pila rehacer');
}

// --- Secuencia del enunciado ---
const editor = new Editor();

editor.agregar('Lola', A);
verificar(editor, ['A'], ['agregar A'], []);

editor.agregar('Lola', B);
verificar(editor, ['A', 'B'], ['agregar B', 'agregar A'], []);

assert.strictEqual(editor.eliminar('Lola', esA), A);
verificar(editor, ['B'], ['eliminar A', 'agregar B', 'agregar A'], []);

assert.strictEqual(editor.deshacer(), true);
verificar(editor, ['A', 'B'], ['agregar B', 'agregar A'], ['eliminar A']);

assert.strictEqual(editor.deshacer(), true);
verificar(editor, ['A'], ['agregar A'], ['agregar B', 'eliminar A']);

assert.strictEqual(editor.rehacer(), true);
verificar(editor, ['A', 'B'], ['agregar B', 'agregar A'], ['eliminar A']);

editor.agregar('Lola', C);
verificar(editor, ['A', 'B', 'C'], ['agregar C', 'agregar B', 'agregar A'], []);

assert.strictEqual(editor.rehacer(), false, 'el último rehacer no debe hacer nada');
verificar(editor, ['A', 'B', 'C'], ['agregar C', 'agregar B', 'agregar A'], []);
console.log('OK: secuencia de los ocho pasos');

// --- Pilas vacías: sin errores ---
const vacio = new Editor();
assert.strictEqual(vacio.deshacer(), false);
assert.strictEqual(vacio.rehacer(), false);
console.log('OK: deshacer y rehacer con pilas vacías');

// --- Eliminar algo inexistente no registra acciones ---
const e2 = new Editor();
e2.agregar('Lola', A);
assert.strictEqual(e2.eliminar('Lola', (d) => d.motivo === 'Z'), null);
assert.strictEqual(e2.eliminar('Mascota inexistente', esA), null);
assert.deepStrictEqual(e2.estado().deshacer, ['agregar A']);
console.log('OK: eliminar inexistente no cambia nada');

// --- Deshacer eliminar restaura la posición exacta ---
const e3 = new Editor();
[A, B, C].forEach((x) => e3.agregar('Lola', x));
e3.eliminar('Lola', (d) => d === B); // intermedio
verificar(e3, ['A', 'C'], ['eliminar B', 'agregar C', 'agregar B', 'agregar A'], []);
e3.deshacer();
verificar(e3, ['A', 'B', 'C'], ['agregar C', 'agregar B', 'agregar A'], ['eliminar B']);

e3.eliminar('Lola', (d) => d === C); // cola
verificar(e3, ['A', 'B'], ['eliminar C', 'agregar C', 'agregar B', 'agregar A'], []);
e3.deshacer();
verificar(e3, ['A', 'B', 'C'], ['agregar C', 'agregar B', 'agregar A'], ['eliminar C']);
console.log('OK: deshacer restaura posición (intermedio y cola)');

console.log('\nTodas las pruebas del Editor pasaron');