
const Nodo = require("../src/Nodo.js");

// HISTORIAL CLÍNICO DE LOLA
// Gata de 4 años

// Primera atencion
const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Segunda atencion
const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

// Tercera atencion
const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// ENLACE DE LOS NODOS 

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
nodo3.siguiente = null;

// La cabeza es el primer nodo del historial
const cabeza = nodo1;

// RECORRIDO DEL HISTORIAL

console.log("===== HISTORIAL CLÍNICO DE LOLA =====");

let actual = cabeza;

while (actual !== null) {
    const atencion = actual.dato;

    console.log("--------------------------");
    console.log("Fecha:", atencion.fecha);
    console.log("Motivo:", atencion.motivo);
    console.log("Veterinario:", atencion.veterinario);
    console.log("Costo:", atencion.costo);

    actual = actual.siguiente;
}

// CALCULAR COSTO TOTAL

let total = 0;
actual = cabeza;

while (actual !== null) {
    total += actual.dato.costo;

    actual = actual.siguiente;
}

console.log("--------------------------");
console.log("Costo total:", total);


console.log("\n===== EXPERIMENTO: ENLACE PERDIDO =====");

// Perdemos la conexion entre el nodo 1 y el nodo 2
nodo1.siguiente = null;

actual = cabeza;

while (actual !== null) {
    console.log("Atención:", actual.dato.motivo);

    actual = actual.siguiente;
}
