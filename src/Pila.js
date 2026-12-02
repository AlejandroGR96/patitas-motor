const Nodo = require('./Nodo');

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    // El nuevo nodo apunta al tope actual y pasa a ser el tope
    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }

    // Devuelve el tope o null si está vacía
    desapilar() {
        if (this.estaVacia()) {
            return null;
        }
        const sale = this.tope;
        this.tope = sale.siguiente;
        sale.siguiente = null;
        this.cantidad--;
        return sale.dato;
    }


    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }


    estaVacia() {
        return this.tope === null;
    }


    tamanio() {
        return this.cantidad;
    }

    // Solo para pruebas y trazas, del tope hacia el fondo
    aArreglo() {
        const resultado = [];
        let actual = this.tope;
        while (actual !== null) {
            resultado.push(actual.dato);
            actual = actual.siguiente;
        }
        return resultado;
    }
}

module.exports = Pila;