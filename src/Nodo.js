class Nodo {
    constructor(dato) {
        this.dato = dato;      // la atención clinica
        this.siguiente = null; // referencia a la proxima atencion
    }
}

module.exports = Nodo;