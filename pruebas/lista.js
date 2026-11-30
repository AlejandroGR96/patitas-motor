
const ListaEnlazada = require("../src/ListaEnlazada.js");
const assert = require("node:assert/strict");

// Datos de prueba
const vacunacion = {
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const controlPeso = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const limpiezaDental = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

const desparasitacion = {
    fecha: "10/01",
    motivo: "Desparasitación",
    veterinario: "Dr. Gómez",
    costo: 30000
};

const consulta = {
    fecha: "05/06",
    motivo: "Consulta general",
    veterinario: "Dra. Ríos",
    costo: 50000
};

// Función auxiliar para verificar el estado de una lista
function verificarLista(lista, datosEsperados, mensaje) {
    assert.deepStrictEqual(
        lista.aArreglo(),
        datosEsperados,
        `${mensaje}: el orden de los datos es incorrecto`
    );

    assert.strictEqual(
        lista.obtenerTamanio(),
        datosEsperados.length,
        `${mensaje}: tamaño incorrecto`
    );

    assert.strictEqual(
        lista.estaVacia(),
        datosEsperados.length === 0,
        `${mensaje}: estado de lista vacía incorrecto`
    );

    if (datosEsperados.length === 0) {
        assert.strictEqual(lista.cabeza, null);
        assert.strictEqual(lista.cola, null);
    } else {
        assert.strictEqual(
            lista.cabeza.dato,
            datosEsperados[0],
            `${mensaje}: cabeza incorrecta`
        );

        assert.strictEqual(
            lista.cola.dato,
            datosEsperados[datosEsperados.length - 1],
            `${mensaje}: cola incorrecta`
        );

        assert.strictEqual(
            lista.cola.siguiente,
            null,
            `${mensaje}: la cola debe apuntar a null`
        );
    }

    console.log(`OK: ${mensaje}`);
}

// PRUEBA 1: FINAL EN LISTA VACÍA

console.log("\n===== PRUEBA 1 =====");

const lista1 = new ListaEnlazada();

lista1.agregarAlFinal(vacunacion);

verificarLista(
    lista1,
    [vacunacion],
    "Agregar al final de una lista vacía"
);

// PRUEBA 2: INICIO EN LISTA VACÍA

console.log("\n===== PRUEBA 2 =====");

const lista2 = new ListaEnlazada();

lista2.agregarAlInicio(vacunacion);

verificarLista(
    lista2,
    [vacunacion],
    "Agregar al inicio de una lista vacía"
);


// PRUEBA 3: FINAL CON UN NODO

console.log("\n===== PRUEBA 3 =====");

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal(vacunacion);
lista3.agregarAlFinal(controlPeso);

verificarLista(
    lista3,
    [vacunacion, controlPeso],
    "Agregar al final de una lista con un nodo"
);


// PRUEBA 4: INICIO CON UN NODO


console.log("\n===== PRUEBA 4 =====");

const lista4 = new ListaEnlazada();

lista4.agregarAlFinal(vacunacion);
lista4.agregarAlInicio(controlPeso);

verificarLista(
    lista4,
    [controlPeso, vacunacion],
    "Agregar al inicio de una lista con un nodo"
);

// PRUEBA 5: FINAL CON VARIOS NODOS


console.log("\n===== PRUEBA 5 =====");

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal(vacunacion);
lista5.agregarAlFinal(controlPeso);
lista5.agregarAlFinal(limpiezaDental);
lista5.agregarAlFinal(consulta);

verificarLista(
    lista5,
    [vacunacion, controlPeso, limpiezaDental, consulta],
    "Agregar al final de una lista con varios nodos"
);


// PRUEBA 6: INICIO CON VARIOS NODOS


console.log("\n===== PRUEBA 6 =====");

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal(vacunacion);
lista6.agregarAlFinal(controlPeso);
lista6.agregarAlFinal(limpiezaDental);
lista6.agregarAlInicio(desparasitacion);

verificarLista(
    lista6,
    [desparasitacion, vacunacion, controlPeso, limpiezaDental],
    "Agregar al inicio de una lista con varios nodos"
);

// PRUEBA ADICIONAL: CALLBACK


console.log("\n===== RECORRIDO CON CALLBACK =====");

lista6.recorrer((dato) => {
    console.log(`${dato.fecha} | ${dato.motivo} | $${dato.costo}`);
});


// PRUEBA ADICIONAL: TAMAÑO Y ESTADO


console.log("\n===== INFORMACIÓN DE LA LISTA =====");
console.log("Está vacía:", lista6.estaVacia());
console.log("Tamaño:", lista6.obtenerTamanio());
console.log("\nTODAS LAS PRUEBAS FINALIZARON CORRECTAMENTE");
