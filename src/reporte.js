const RegistroClinico = require('./RegistroClinico');
const ATENCIONES = require('./datos');

const formato = (n) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Carga de datos
const registro = new RegistroClinico();
ATENCIONES.forEach(({ mascota, ...atencion }) => {
    registro.registrarAtencion(mascota, atencion);
});

// Reporte
registro.nombres().forEach((nombre) => {
    const historial = registro.obtenerHistorial(nombre);

    console.log(`\n=== ${nombre} ===`);

    let total = 0;
    historial.recorrer((a) => {
        console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${formato(a.costo)}`);
        total += a.costo;
    });

    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${formato(total)}`);

    const vacuna = historial.buscar((a) => a.motivo.includes('Vacunación'));
    console.log(
        vacuna
            ? `Última vacunación: ${vacuna.fecha} (${vacuna.veterinario})`
            : 'Última vacunación: sin registro'
    );
});