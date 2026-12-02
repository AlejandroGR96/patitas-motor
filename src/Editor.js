const Pila = require('./Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const aplicar = () => this.registro.registrarAtencion(mascota, atencion);
        const revertir = () =>
            this.registro.obtenerHistorial(mascota).eliminar((d) => d === atencion);

        aplicar();
        this._registrarAccion({
            descripcion: `agregar ${atencion.motivo}`,
            aplicar,
            revertir,
        });
    }

    // Elimina la primera atención que cumple la condición.
    // Devuelve el dato eliminado, o null si no había nada que eliminar.
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        // Antes de eliminar, anota quién iba justo antes para poder reinsertar
        // la atención en su posición exacta al deshacer
        let previo = null;
        let hallado = false;
        historial.recorrer((d) => {
            if (!hallado) {
                if (condicion(d)) {
                    hallado = true;
                } else {
                    previo = d;
                }
            }
        });
        if (!hallado) {
            return null; // nada que eliminar: no se registra ninguna acción
        }

        const dato = historial.eliminar(condicion);

        const aplicar = () => historial.eliminar((d) => d === dato);
        const revertir = () => {
            if (previo === null) {
                historial.agregarAlInicio(dato); 
            } else {
                historial.insertarDespuesDe((d) => d === previo, dato);
            }
        };

        this._registrarAccion({
            descripcion: `eliminar ${dato.motivo}`,
            aplicar,
            revertir,
        });
        return dato;
    }

    // Devuelve true si deshizo algo, false si no había nada
    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }
        const accion = this.pilaDeshacer.desapilar();
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    // Devuelve true si rehízo algo, false si no había nada
    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }
        const accion = this.pilaRehacer.desapilar();
        accion.aplicar();
        this.pilaDeshacer.apilar(accion); 
        return true;
    }

    // Estado de ambas pilas (tope primero), útil para las trazas
    estado() {
        return {
            deshacer: this.pilaDeshacer.aArreglo().map((a) => a.descripcion),
            rehacer: this.pilaRehacer.aArreglo().map((a) => a.descripcion),
        };
    }

    // Toda acción nueva invalida lo que se podía rehacer
    _registrarAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }
}

module.exports = Editor;