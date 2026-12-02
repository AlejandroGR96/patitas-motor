const assert = require('assert');
const Cola = require('../src/Cola');

function contarNodos(cola) {
    let n = 0;
    let actual = cola.frente;
    while (actual !== null) {
        n++;
        actual = actual.siguiente;
    }
    return n;
}

// Verifica el estado interno de la cola
function verificar(cola, tamanioEsperado, mascotaFrente, mascotaFinal) {
    assert.strictEqual(cola.tamanio(), tamanioEsperado, 'tamanio incorrecto');
    assert.strictEqual(contarNodos(cola), tamanioEsperado, 'tamanio != nodos reales');
    assert.strictEqual(cola.estaVacia(), tamanioEsperado === 0);

    if (tamanioEsperado === 0) {
        assert.strictEqual(cola.frente, null, 'frente debe ser null');
        assert.strictEqual(cola.final, null, 'final debe ser null');
    } else {
        assert.strictEqual(cola.frente.dato.mascota, mascotaFrente, 'frente incorrecto');
        assert.strictEqual(cola.final.dato.mascota, mascotaFinal, 'final incorrecto');
        assert.strictEqual(cola.final.siguiente, null, 'final.siguiente debe ser null');
    }
}

const turnos = [
    { mascota: 'Lola', tutor: 'Ana Pérez', horaLlegada: '08:00', motivo: 'Vacunación' },
    { mascota: 'Toby', tutor: 'Carlos Ruiz', horaLlegada: '08:10', motivo: 'Cojera' },
    { mascota: 'Mía', tutor: 'Laura Gómez', horaLlegada: '08:25', motivo: 'Control' },
    { mascota: 'Rocky', tutor: 'Pedro Díaz', horaLlegada: '08:40', motivo: 'Vómito' },
    { mascota: 'Nala', tutor: 'Sofía Mora', horaLlegada: '08:55', motivo: 'Limpieza dental' },
];

const cola = new Cola();

// Cola vacía
verificar(cola, 0);
assert.strictEqual(cola.desencolar(), null, 'desencolar en vacía debe dar null');
assert.strictEqual(cola.verFrente(), null);
verificar(cola, 0);
console.log('OK: cola vacía y desencolar sin errores');

// Encolar los cinco turnos
turnos.forEach((t) => cola.encolar(t));
verificar(cola, 5, 'Lola', 'Nala');
console.log('OK: cinco turnos encolados');

// verFrente no saca a nadie
assert.strictEqual(cola.verFrente().mascota, 'Lola');
verificar(cola, 5, 'Lola', 'Nala');
console.log('OK: verFrente no modifica la cola');

// FIFO: salen en el orden en que llegaron
const salida = [];
let restantes = 5;
while (!cola.estaVacia()) {
    const turno = cola.desencolar();
    salida.push(turno.mascota);
    restantes--;
    if (restantes > 0) {
        verificar(cola, restantes, turnos[5 - restantes].mascota, 'Nala');
    }
}
assert.deepStrictEqual(salida, ['Lola', 'Toby', 'Mía', 'Rocky', 'Nala']);
verificar(cola, 0);
console.log('OK: los turnos salieron en orden de llegada');

// Después de vaciarse, desencolar sigue devolviendo null
assert.strictEqual(cola.desencolar(), null);
verificar(cola, 0);
console.log('OK: desencolar en cola vaciada devuelve null');

// La cola se puede reutilizar tras vaciarse
cola.encolar(turnos[0]);
verificar(cola, 1, 'Lola', 'Lola');
assert.strictEqual(cola.frente, cola.final, 'con un turno, frente y final son el mismo nodo');
console.log('OK: la cola funciona después de vaciarse');

console.log('\nTodas las pruebas de Cola pasaron');

