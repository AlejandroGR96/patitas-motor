const ATENCIONES = [
    { mascota: 'Lola', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
    { mascota: 'Lola', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
    { mascota: 'Lola', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
    { mascota: 'Toby', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
    { mascota: 'Toby', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
    { mascota: 'Toby', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
    { mascota: 'Mía', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
    { mascota: 'Mía', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
];

const LLEGADAS = [
    { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
    { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
    { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
    { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
    { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
    { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
    { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
];

module.exports = LLEGADAS, ATENCIONES;
