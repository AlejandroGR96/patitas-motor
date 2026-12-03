const assert = require('assert');
const {
    catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango,
} = require('../src/catalogo');

const [consultas, cirugias, vacunas] = catalogo.subcategorias;
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };

// --- buscarServicio: primer nivel, más profundo, inexistente, vacía ---
assert.strictEqual(buscarServicio(catalogo, 'Rabia').precio, 45000);
assert.strictEqual(buscarServicio(catalogo, 'Dermatología').precio, 110000);
assert.strictEqual(buscarServicio(catalogo, 'Peluquería'), null);
assert.strictEqual(buscarServicio(vacia, 'Rabia'), null);
console.log('OK: buscarServicio');

// --- Retorno temprano: no toca la categoría trampa ---
const trampa = {
    nombre: 'Trampa',
    get servicios() { throw new Error('se siguió recorriendo'); },
    subcategorias: [],
};
const arbolTrampa = {
    nombre: 'Raíz',
    servicios: [],
    subcategorias: [
        { nombre: 'A', servicios: [{ nombre: 'Objetivo', precio: 1 }], subcategorias: [] },
        trampa,
    ],
};
assert.doesNotThrow(() => buscarServicio(arbolTrampa, 'Objetivo'));
assert.throws(() => buscarServicio(arbolTrampa, 'Otro'), /se siguió recorriendo/); // la trampa sí es alcanzable
assert.doesNotThrow(() => rutaDeServicio(arbolTrampa, 'Objetivo'));
console.log('OK: retorno temprano');

// --- rutaDeServicio ---
assert.deepStrictEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
assert.deepStrictEqual(rutaDeServicio(catalogo, 'Rabia'), ['Patitas', 'Vacunas', 'Rabia']);
assert.deepStrictEqual(rutaDeServicio(catalogo, 'Dermatología'), ['Patitas', 'Consultas', 'Especializada', 'Dermatología']);
assert.strictEqual(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.strictEqual(rutaDeServicio(vacia, 'Gata'), null);
console.log('OK: rutaDeServicio');

// --- precioPaquete ---
assert.strictEqual(precioPaquete(cirugias), 702000);   // 780.000 con 10 % de descuento
assert.strictEqual(precioPaquete(vacunas), 117000);    // 130.000 con 10 % de descuento
assert.strictEqual(precioPaquete(catalogo), 1170000);  // 1.300.000 con 10 % de descuento
assert.strictEqual(precioPaquete(vacia), 0);
console.log('OK: precioPaquete');

// --- serviciosEnRango (bordes inclusivos) ---
const nombres = (lista) => lista.map((s) => s.nombre);
assert.deepStrictEqual(nombres(serviciosEnRango(catalogo, 80000, 150000)), [
    'Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina',
]);
assert.deepStrictEqual(serviciosEnRango(catalogo, 1000000, 2000000), []);
assert.deepStrictEqual(serviciosEnRango(catalogo, 200000, 100000), []); // min > max
assert.deepStrictEqual(serviciosEnRango(vacia, 0, 999999), []);
console.log('OK: serviciosEnRango');

// --- El catálogo ampliado se actualiza sin cambiar el código ---
const ampliado = structuredClone(catalogo);
ampliado.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre: 'Oftalmología',
    servicios: [{ nombre: 'Examen de fondo de ojo', precio: 95000 }],
    subcategorias: [],
});
assert.deepStrictEqual(rutaDeServicio(ampliado, 'Examen de fondo de ojo'),
    ['Patitas', 'Consultas', 'Especializada', 'Oftalmología', 'Examen de fondo de ojo']);
assert.strictEqual(precioPaquete(ampliado), 1255500); // 1.395.000 con 10 % de descuento
console.log('OK: catálogo ampliado');

// --- Documentación ejecutable del error: descuento en cada llamada ---
function precioPaqueteIncorrecto(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    for (const sub of categoria.subcategorias) {
        total += precioPaqueteIncorrecto(sub);
    }
    return Math.round(total * 0.9); // ¡el descuento se repite en cada nivel!
}
assert.strictEqual(precioPaqueteIncorrecto(cirugias), 631800);
assert.strictEqual(precioPaqueteIncorrecto(catalogo), 970380);
console.log('OK: error del descuento repetido reproducido');

console.log('\nTodas las pruebas de búsquedas y paquetes pasaron');