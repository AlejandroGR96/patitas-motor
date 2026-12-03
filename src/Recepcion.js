const Cola = require('./Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === 'Urgencia') {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === 'General') {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno desconocido: ${turno.tipo}`);
        }
    }

    // Urgencias primero; si no hay, generales; null si no hay nadie
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }
        return this.generales.desencolar();
    }

    salaVacia() {
        return this.urgencias.estaVacia() && this.generales.estaVacia();
    }
}

module.exports = Recepcion;