const ListaEnlazada = require('../src/ListaEnlazada');

function construir(n) {
    const lista = new ListaEnlazada();
    for (let i = 0; i < n; i++) {
        lista.agregarAlFinal({
            fecha: '01/01',
            motivo: `Atención ${i}`,
            veterinario: 'Dra. Ríos',
            costo: 1000,
        });
    }
    return lista;
}

// Mide cuántas llamadas anidadas aguanta este equipo con una función simple
function profundidadMaxima() {
    let profundidad = 0;
    function bajar() {
        profundidad++;
        bajar();
    }
    try {
        bajar();
    } catch (error) {
        if (!(error instanceof RangeError)) throw error;
    }
    return profundidad;
}

console.log(`Profundidad máxima de la pila en este equipo: ~${profundidadMaxima()} llamadas\n`);

[1000, 5000, 10000, 20000, 50000, 100000].forEach((n) => {
    const lista = construir(n);

    try {
        console.log(`${n} nodos -> tamanioRecursivo() = ${lista.tamanioRecursivo()}`);
    } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        console.log(`${n} nodos -> RangeError: ${error.message}`);
    }

    // La versión iterativa no tiene este problema
    console.log(`${n} nodos -> costoTotal() iterativo = ${lista.costoTotal()}\n`);
});