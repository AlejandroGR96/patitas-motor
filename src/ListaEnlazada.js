const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // Usa la referencia a la cola, sin recorrer
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
    }

    // Solo reasigna la cabeza
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++;
    }

    // Visita cada nodo una vez
    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];
        this.recorrer((dato) => resultado.push(dato));
        return resultado;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    // Devuelve el primer dato que cumple la condición, o null
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    // Devuelve true si insertó, false si no encontró el nodo
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
        }
        if (actual === null) {
            return false; 
        }

        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente; 
        actual.siguiente = nuevo;           
        if (actual === this.cola) {
            this.cola = nuevo;                
        }
        this.tamanio++;
        return true;
    }

    // Devuelve el dato eliminado, o null si no existe
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) {
            return null; 
        }

        if (anterior === null) {
            this.cabeza = actual.siguiente;   
        } else {
            anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) {
            this.cola = anterior;      
        }

        actual.siguiente = null;            
        this.tamanio--;
        return actual.dato;
    }
}


module.exports = ListaEnlazada;