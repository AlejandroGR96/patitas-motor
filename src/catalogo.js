const catalogo = {
    nombre: 'Patitas',
    servicios: [],
    subcategorias: [
        {
            nombre: 'Consultas',
            servicios: [
                { nombre: 'Consulta general', precio: 60000 },
                { nombre: 'Consulta a domicilio', precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: 'Especializada',
                    servicios: [
                        { nombre: 'Dermatología', precio: 110000 },
                        { nombre: 'Cardiología', precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: 'Cirugías',
            servicios: [],
            subcategorias: [
                {
                    nombre: 'Esterilización',
                    servicios: [
                        { nombre: 'Gata', precio: 280000 },
                        { nombre: 'Perra', precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: 'Limpieza dental',
                    servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: 'Vacunas',
            servicios: [
                { nombre: 'Rabia', precio: 45000 },
                { nombre: 'Triple felina', precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

const formatoPrecio = (n) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Cuenta los servicios de la categoría y de todas sus subcategorías
function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);
    }
    return total;
}

// Imprime el catálogo con sangría según el nivel
function listarCatalogo(categoria, nivel = 0) {
    const sangria = ' '.repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);
    for (const servicio of categoria.servicios) {
        console.log(`${sangria}  - ${servicio.nombre}: ${formatoPrecio(servicio.precio)}`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1);
    }
}

// Niveles del catálogo: una categoría sin subcategorías tiene 1
function profundidad(categoria) {
    let maxSub = 0;
    for (const sub of categoria.subcategorias) {
        const p = profundidad(sub);
        if (p > maxSub) {
            maxSub = p;
        }
    }
    return 1 + maxSub;
}

const DESCUENTO_PAQUETE = 0.1; // 10 %

// Devuelve el servicio o null. Se detiene al encontrarlo (retorno temprano).
function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }
    for (const sub of categoria.subcategorias) {
        const encontrado = buscarServicio(sub, nombre);
        if (encontrado !== null) {
            return encontrado; // no sigue con las demás subcategorías
        }
    }
    return null;
}

// Devuelve la ruta completa, por ejemplo ["Patitas", "Cirugías", "Esterilización", "Gata"]
function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }
    for (const sub of categoria.subcategorias) {
        const ruta = rutaDeServicio(sub, nombre);
        if (ruta !== null) {
            return [categoria.nombre, ...ruta]; // antepone la categoría actual al volver
        }
    }
    return null;
}

// Auxiliar recursiva: solo suma, sin descuento
function sumaServicios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    for (const sub of categoria.subcategorias) {
        total += sumaServicios(sub);
    }
    return total;
}

// Principal: el descuento se aplica una sola vez, sobre el total
function precioPaquete(categoria) {
    const total = sumaServicios(categoria);
    return Math.round(total * (1 - DESCUENTO_PAQUETE));
}

// Auxiliar recursiva: acumula en el arreglo que recibe
function recolectarEnRango(categoria, min, max, resultado) {
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultado.push(servicio);
        }
    }
    for (const sub of categoria.subcategorias) {
        recolectarEnRango(sub, min, max, resultado);
    }
}

// Principal: crea el arreglo, llama a la auxiliar y lo devuelve
function serviciosEnRango(categoria, min, max) {
    const resultado = [];
    recolectarEnRango(categoria, min, max, resultado);
    return resultado;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
};

// Demostración: node src/catalogo.js
if (require.main === module) {
    listarCatalogo(catalogo);
    console.log(`\nServicios: ${contarServicios(catalogo)}`);
    console.log(`Profundidad: ${profundidad(catalogo)}`);
}