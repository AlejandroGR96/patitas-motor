const Recepcion = require('./Recepcion');
const LLEGADAS = require('./datos');

const DURACION = 20; // minutos por atención

const aMinutos = (hora) => {
    const [h, m] = hora.split(':').map(Number);
    return h * 60 + m;
};

const formatoHora = (min) =>
    `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

function simular(llegadasOriginales) {
    const llegadas = llegadasOriginales.map((l) => ({
        mascota: l.mascota,
        tipo: l.tipo,
        motivo: l.motivo,
        llegada: aMinutos(l.hora),
    }));

    const recepcion = new Recepcion();
    const atenciones = [];
    let reloj = 0;
    let i = 0; // próxima llegada por registrar

    let sumaUrgencias = 0, cantUrgencias = 0;
    let sumaGenerales = 0, cantGenerales = 0;

    while (atenciones.length < llegadas.length) {
        // 1. Registrar a todos los que ya llegaron (incluye quien llega justo ahora)
        while (i < llegadas.length && llegadas[i].llegada <= reloj) {
            recepcion.registrarLlegada(llegadas[i]);
            i++;
        }

        // 2. Llamar al siguiente
        const turno = recepcion.llamarSiguiente();

        if (turno === null) {
            // Consultorio libre y sala vacía: saltar a la próxima llegada
            reloj = llegadas[i].llegada;
            continue;
        }

        // 3. Atender
        const espera = reloj - turno.llegada;
        atenciones.push({
            mascota: turno.mascota,
            tipo: turno.tipo,
            llegada: turno.llegada,
            inicio: reloj,
            espera,
        });

        if (turno.tipo === 'Urgencia') {
            sumaUrgencias += espera;
            cantUrgencias++;
        } else {
            sumaGenerales += espera;
            cantGenerales++;
        }

        reloj += DURACION;
    }

    return {
        atenciones,
        promedioUrgencias: cantUrgencias > 0 ? sumaUrgencias / cantUrgencias : 0,
        promedioGenerales: cantGenerales > 0 ? sumaGenerales / cantGenerales : 0,
        horaFin: reloj,
    };
}

module.exports = { simular, aMinutos, formatoHora };

// Reporte (solo cuando se ejecuta directamente: node src/simulacion.js)
if (require.main === module) {
    const resultado = simular(LLEGADAS);

    console.log('Atención del sábado, en orden real:\n');
    resultado.atenciones.forEach((a) => {
        console.log(
            `${a.mascota.padEnd(6)} | ${a.tipo.padEnd(8)} | llegó ${formatoHora(a.llegada).padStart(4)} ` +
            `| atendida ${formatoHora(a.inicio).padStart(5)} | espera ${a.espera} min`
        );
    });

    console.log(`\nEspera promedio urgencias: ${resultado.promedioUrgencias.toFixed(2)} min`);
    console.log(`Espera promedio generales: ${resultado.promedioGenerales.toFixed(2)} min`);
    console.log(`Fin de la jornada: ${formatoHora(resultado.horaFin)}`);
}