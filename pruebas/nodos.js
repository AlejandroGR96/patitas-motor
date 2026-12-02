const Nodo = require('../src/Nodo');

// Atenciones de Lola, gata de 4 años
const vacunacion = new Nodo({
    fecha: '02/02',
    motivo: 'Vacunación',
    veterinario: 'Dra. Ríos',
    costo: 85000,
});
const controlPeso = new Nodo({
    fecha: '15/03',
    motivo: 'Control de peso',
    veterinario: 'Dr. Gómez',
    costo: 40000,
});
const limpiezaDental = new Nodo({
    fecha: '20/05',
    motivo: 'Limpieza dental',
    veterinario: 'Dra. Ríos',
    costo: 150000,
});

// Enlace manual en orden cronológico
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;

const cabeza = vacunacion;

const formato = (n) => '$' + n.toLocaleString('es-CO');

// Recorrido 1: imprimir cada atención
console.log('Historial de Lola:');
let actual = cabeza;
while (actual !== null) {
    const a = actual.dato;
    console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${formato(a.costo)}`);
    actual = actual.siguiente;
}

// Recorrido 2: costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo total: ${formato(total)}`);