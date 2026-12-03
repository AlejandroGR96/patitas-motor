const assert = require('assert');
const { simular, llamarConAviso } = require('../src/simulacion');
const Recepcion = require('../src/Recepcion');
const LLEGADAS = require('../src/datos');

// Cada mascota debe tener exactamente su atención en su historial
function verificarHistoriales(resultado) {
    LLEGADAS.forEach((l) => {
        const historial = resultado.editor.registro.obtenerHistorial(l.mascota);
        assert.ok(historial !== null, `${l.mascota} sin historial`);
        assert.strictEqual(historial.obtenerTamanio(), 1, `${l.mascota}: tamaño del historial`);
        assert.strictEqual(historial.cabeza.dato.motivo, l.motivo, `${l.mascota}: atención equivocada`);
    });
    assert.strictEqual(resultado.editor.registro.nombres().length, 7);
    assert.strictEqual(resultado.editor.pilaDeshacer.tamanio(), 7);
    assert.ok(resultado.editor.pilaRehacer.estaVacia(), 'rehacer debe quedar vacía');
}

// Con el error de la recepcionista
const mensajes = [];
const conError = simular(LLEGADAS, {
    errorSimulado: { mascota: 'Luna', registradaEn: 'Max' },
    log: (m) => mensajes.push(m),
});
assert.strictEqual(conError.correcciones, 1);
assert.ok(mensajes.some((m) => m.includes('Error detectado')));
assert.ok(mensajes.some((m) => m.includes('sala de espera está vacía')));
verificarHistoriales(conError);
assert.ok(Math.abs(conError.promedioUrgencias - 25 / 3) < 1e-9);
assert.strictEqual(conError.promedioGenerales, 58.75);
console.log('OK: simulación con error corregido con deshacer');

// Sin error
const sinError = simular(LLEGADAS);
assert.strictEqual(sinError.correcciones, 0);
verificarHistoriales(sinError);
console.log('OK: simulación sin errores');

// Llamar con la sala vacía no falla y avisa
const avisos = [];
assert.strictEqual(llamarConAviso(new Recepcion(), (m) => avisos.push(m)), null);
assert.strictEqual(avisos.length, 1);

const conGente = new Recepcion();
conGente.registrarLlegada({ mascota: 'Lola', tipo: 'General', motivo: 'Control', llegada: 0 });
assert.strictEqual(llamarConAviso(conGente, (m) => avisos.push(m)).mascota, 'Lola');
assert.strictEqual(avisos.length, 1, 'no debe avisar si había alguien');
console.log('OK: sala vacía sin errores');

console.log('\nTodas las pruebas de integración pasaron');