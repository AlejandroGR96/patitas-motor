const Nodo = require('./Nodo');

class Cola {
    constructor() {
        this.frente = null; // el próximo en salir
        this.final = null;  // el último en llegar
        this.cantidad = 0;
    }

    // Agrega al final de la fila
    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.frente = nuevo;
        } else {
            this.final.siguiente = nuevo;
        }
        this.final = nuevo;
        this.cantidad++;
    }

    // Saca al primero de la fila; null si está vacía
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }
        const saliente = this.frente;
        this.frente = saliente.siguiente;
        if (this.frente === null) {
            this.final = null; // 
        }
        saliente.siguiente = null;
        this.cantidad--;
        return saliente.dato;
    }

    //Mira quien sigue sin sacarlo
    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    estaVacia() {
        return this.frente === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;