const assert = require('assert');
const { simular, aMinutos } = require('../src/simulacion');
const LLEGADAS = require('../src/datos');

const { atenciones, promedioUrgencias, promedioGenerales } = simular(LLEGADAS);

// Traza manual de la bitácora (horas en minutos)
const esperado = [
    { mascota: 'Toby', inicio: aMinutos('8:00'), espera: 0 },
    { mascota: 'Luna', inicio: aMinutos('8:20'), espera: 10 },
    { mascota: 'Kira', inicio: aMinutos('8:40'), espera: 15 },
    { mascota: 'Rocky', inicio: aMinutos('9:00'), espera: 0 },
    { mascota: 'Max', inicio: aMinutos('9:20'), espera: 75 },
    { mascota: 'Simón', inicio: aMinutos('9:40'), espera: 80 },
    { mascota: 'Nala', inicio: aMinutos('10:00'), espera: 80 },
];

assert.strictEqual(atenciones.length, esperado.length);
esperado.forEach((e, k) => {
    assert.strictEqual(atenciones[k].mascota, e.mascota, `orden incorrecto en posición ${k}`);
    assert.strictEqual(atenciones[k].inicio, e.inicio, `hora de inicio de ${e.mascota}`);
    assert.strictEqual(atenciones[k].espera, e.espera, `espera de ${e.mascota}`);
});
console.log('OK: coincide con la traza manual');

assert.ok(Math.abs(promedioUrgencias - 25 / 3) < 1e-9);
assert.strictEqual(promedioGenerales, 58.75);
console.log('OK: promedios correctos');

// Nadie es atendido antes de llegar
atenciones.forEach((a) => assert.ok(a.inicio >= a.llegada, `${a.mascota} atendida antes de llegar`));
console.log('OK: nadie atendido antes de su llegada');

// Ninguna general se atiende mientras una urgencia ya llegada espera
atenciones.filter((g) => g.tipo === 'General').forEach((g) => {
    atenciones.filter((u) => u.tipo === 'Urgencia').forEach((u) => {
        const urgenciaEsperando = u.llegada <= g.inicio && u.inicio > g.inicio;
        assert.ok(!urgenciaEsperando, `${g.mascota} pasó por encima de ${u.mascota}`);
    });
});
console.log('OK: las urgencias tienen prioridad');

// Orden de llegada dentro de cada tipo
['Urgencia', 'General'].forEach((tipo) => {
    const delTipo = atenciones.filter((a) => a.tipo === tipo);
    for (let k = 1; k < delTipo.length; k++) {
        assert.ok(delTipo[k - 1].llegada <= delTipo[k].llegada, `orden roto en ${tipo}`);
    }
});
console.log('OK: orden de llegada respetado dentro de cada tipo');

console.log('\nTodas las pruebas de Recepción pasaron');