
const Nodo = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // Agregar un dato al final
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    // Agregar un dato al inicio
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    // Recorrer la lista ejecutando un callback
    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // Convertir la lista a un arreglo
    aArreglo() {
        const arreglo = [];

        this.recorrer((dato) => {
            arreglo.push(dato);
        });

        return arreglo;
    }

    // Comprobar si la lista está vacía
    estaVacia() {
        return this.cabeza === null;
    }

    // Obtener el tamaño de la lista
    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
