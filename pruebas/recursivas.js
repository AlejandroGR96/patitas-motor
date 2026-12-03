const assert = require('assert');
const RegistroClinico = require('../src/RegistroClinico');
const ListaEnlazada = require('../src/ListaEnlazada');
const ATENCIONES = require('../src/datos');

const registro = new RegistroClinico();
ATENCIONES.forEach(({ mascota, ...atencion }) => {
    registro.registrarAtencion(mascota, atencion);
});

// Captura lo que imprime una función
function capturar(fn) {
    const lineas = [];
    const original = console.log;
    console.log = (m) => lineas.push(m);
    try {
        fn();
    } finally {
        console.log = original;
    }
    return lineas;
}

const esVacuna = (a) => a.motivo.includes('Vacunación');
const costosEsperados = { Lola: 275000, Toby: 265000, 'Mía': 280000 };

['Lola', 'Toby', 'Mía'].forEach((nombre) => {
    const h = registro.obtenerHistorial(nombre);
    const antes = h.aArreglo();

    // Tamaño
    assert.strictEqual(h.tamanioRecursivo(), h.obtenerTamanio(), `${nombre}: tamaño`);

    // Costo total
    assert.strictEqual(h.costoTotalRecursivo(), h.costoTotal(), `${nombre}: costo`);
    assert.strictEqual(h.costoTotalRecursivo(), costosEsperados[nombre]);

    // Búsqueda (mismo objeto, o null en ambos casos)
    assert.strictEqual(h.buscarRecursivo(esVacuna), h.buscar(esVacuna), `${nombre}: búsqueda`);

    // Imprimir al revés vs. arreglo invertido
    const alReves = capturar(() => h.imprimirAlReves((a) => a.motivo));
    assert.deepStrictEqual(alReves, h.aArreglo().reverse().map((a) => a.motivo), `${nombre}: al revés`);

    // No modifica la lista
    assert.deepStrictEqual(h.aArreglo(), antes, `${nombre}: la lista cambió`);
});
console.log('OK: recursivas = iterativas con Lola, Toby y Mía');

// Mía no tiene vacunación: ambas devuelven null
assert.strictEqual(registro.obtenerHistorial('Mía').buscarRecursivo(esVacuna), null);

// Formato por defecto, de la más reciente a la más antigua
const lineasLola = capturar(() => registro.obtenerHistorial('Lola').imprimirAlReves());
assert.strictEqual(lineasLola[0], '20/05 | Limpieza dental | Dra. Ríos | $150.000');
assert.strictEqual(lineasLola[2], '02/02 | Vacunación anual | Dra. Ríos | $85.000');
console.log('OK: imprimirAlReves con formato por defecto');

// Lista vacía
const vacia = new ListaEnlazada();
assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(esVacuna), null);
assert.deepStrictEqual(capturar(() => vacia.imprimirAlReves()), []);
console.log('OK: lista vacía');

console.log('\nTodas las pruebas recursivas pasaron');