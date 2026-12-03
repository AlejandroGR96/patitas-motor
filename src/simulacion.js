const Recepcion = require('./Recepcion');
const Editor = require('./Editor');
const LLEGADAS = require('./datos');

const DURACION = 20; // minutos por atención

const aMinutos = (hora) => {
    const [h, m] = hora.split(':').map(Number);
    return h * 60 + m;
};

const formatoHora = (min) =>
    `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

const plural = (n) => `${n} ${n === 1 ? 'atención' : 'atenciones'}`;

const textoPilas = (editor) => {
    const e = editor.estado();
    return `deshacer: [${e.deshacer.join(', ')}] | rehacer: [${e.rehacer.join(', ')}]`;
};

// Llama al siguiente; con la sala vacía avisa y devuelve null, sin fallar
function llamarConAviso(recepcion, log = console.log) {
    const turno = recepcion.llamarSiguiente();
    if (turno === null) {
        log('Aviso: la sala de espera está vacía, no hay a quién llamar.');
    }
    return turno;
}

// ¿La atención quedó en el historial de la mascota correcta?
function estaRegistrada(editor, mascota, atencion) {
    const historial = editor.registro.obtenerHistorial(mascota);
    return historial !== null && historial.buscar((d) => d === atencion) !== null;
}

function simular(llegadasOriginales, opciones = {}) {
    const {
        editor = new Editor(),
        errorSimulado = null, // { mascota: 'Luna', registradaEn: 'Max' }
        log = () => { },
    } = opciones;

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
    let correcciones = 0;

    let sumaUrgencias = 0, cantUrgencias = 0;
    let sumaGenerales = 0, cantGenerales = 0;

    while (atenciones.length < llegadas.length) {
        // 1. Registrar a todos los que ya llegaron (incluye quien llega justo ahora)
        while (i < llegadas.length && llegadas[i].llegada <= reloj) {
            recepcion.registrarLlegada(llegadas[i]);
            i++;
        }

        // 2. Sala vacía: el consultorio espera y el reloj salta a la próxima llegada
        if (recepcion.salaVacia()) {
            if (i >= llegadas.length) break; // defensa: no queda nadie por llegar
            reloj = llegadas[i].llegada;
            continue;
        }

        // 3. Llamar y atender
        const turno = recepcion.llamarSiguiente();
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

        // 4. Al terminar, la recepcionista registra la atención en un historial
        const atencion = {
            motivo: turno.motivo,
            tipo: turno.tipo,
            llegada: formatoHora(turno.llegada),
            inicio: formatoHora(reloj),
            fin: formatoHora(reloj + DURACION),
            espera,
        };

        let destino = turno.mascota;
        if (errorSimulado !== null && errorSimulado.mascota === turno.mascota) {
            destino = errorSimulado.registradaEn; // la recepcionista se equivoca de mascota
        }

        editor.agregar(destino, atencion);
        log(`[${atencion.fin}] Atención de ${turno.mascota} registrada en el historial de ${destino}`);

        // 5. Verificación: ¿quedó en el historial correcto?
        if (!estaRegistrada(editor, turno.mascota, atencion)) {
            correcciones++;
            log(`  Error detectado: la atención de ${turno.mascota} no está en el historial de ${turno.mascota}`);
            editor.deshacer();
            log(`  Se deshace el último registro. Historial de ${destino}: ` +
                `${plural(editor.registro.obtenerHistorial(destino).obtenerTamanio())}`);
            log(`  Pilas -> ${textoPilas(editor)}`);
            editor.agregar(turno.mascota, atencion);
            log(`  Atención de ${turno.mascota} registrada en el historial de ${turno.mascota}`);
            log(`  Pilas -> ${textoPilas(editor)}`);
        }

        reloj += DURACION;
    }

    // Validación de seguridad: llamar con la sala vacía no falla
    llamarConAviso(recepcion, (m) => log(`[${formatoHora(reloj)}] ${m}`));

    return {
        atenciones,
        promedioUrgencias: cantUrgencias > 0 ? sumaUrgencias / cantUrgencias : 0,
        promedioGenerales: cantGenerales > 0 ? sumaGenerales / cantGenerales : 0,
        horaFin: reloj,
        editor,
        correcciones,
    };
}

module.exports = { simular, aMinutos, formatoHora, llamarConAviso };

// Reporte completo (solo al ejecutar: node src/simulacion.js)
if (require.main === module) {
    console.log('=== Mañana del sábado ===\n');
    console.log('Eventos:');
    const resultado = simular(LLEGADAS, {
        errorSimulado: { mascota: 'Luna', registradaEn: 'Max' },
        log: console.log,
    });

    console.log('\nReporte de atención (orden real):');
    resultado.atenciones.forEach((a) => {
        console.log(
            `${a.mascota.padEnd(6)} | ${a.tipo.padEnd(8)} | llegó ${formatoHora(a.llegada).padStart(4)} ` +
            `| atendida ${formatoHora(a.inicio).padStart(5)} | espera ${a.espera} min`
        );
    });
    console.log(`\nEspera promedio urgencias: ${resultado.promedioUrgencias.toFixed(2)} min`);
    console.log(`Espera promedio generales: ${resultado.promedioGenerales.toFixed(2)} min`);
    console.log(`Fin de la jornada: ${formatoHora(resultado.horaFin)}`);
    console.log(`Correcciones con deshacer: ${resultado.correcciones}`);

    console.log('\nHistoriales actualizados:');
    LLEGADAS.forEach((l) => {
        const historial = resultado.editor.registro.obtenerHistorial(l.mascota);
        console.log(`\n${l.mascota} (${plural(historial.obtenerTamanio())})`);
        historial.recorrer((a) => {
            console.log(`  ${a.inicio}-${a.fin} | ${a.motivo} (${a.tipo}) | espera ${a.espera} min`);
        });
    });
}