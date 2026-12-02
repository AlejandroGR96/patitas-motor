const Cola = require('../src/Cola');

const N = 100000;

// Turnos creados de antemano, iguales para ambas implementaciones
const turnos = [];
for (let i = 0; i < N; i++) {
    turnos.push({
        mascota: `Mascota ${i}`,
        tutor: `Tutor ${i}`,
        horaLlegada: i,
        motivo: 'Consulta',
    });
}

// Cola con nodos
const cola = new Cola();
console.time('Cola (nodos): encolar');
for (let i = 0; i < N; i++) {
    cola.encolar(turnos[i]);
}
console.timeEnd('Cola (nodos): encolar');

console.time('Cola (nodos): desencolar');
while (!cola.estaVacia()) {
    cola.desencolar();
}
console.timeEnd('Cola (nodos): desencolar');

// Arreglo con push y shift
const arreglo = [];
console.time('Arreglo: push');
for (let i = 0; i < N; i++) {
    arreglo.push(turnos[i]);
}
console.timeEnd('Arreglo: push');

console.time('Arreglo: shift');
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd('Arreglo: shift');