// Única fuente de precios, servicios y zona base para las páginas de atención a domicilio.
// Cobertura en toda la Región Metropolitana, sin recargo por traslado.
const RX = ['Tórax', 'Extremidades', 'Cadera y pelvis', 'Columna', 'Cavum', 'Senos paranasales'];
const ECO = [
  'Abdominal y renal',
  'Mamaria',
  'Tiroides y partes blandas de cuello',
  'Musculoesquelética',
  'Doppler venoso de extremidades inferiores',
  'Pelviana transabdominal',
];

// Cambiar a true y regenerar para volver a mostrar la reserva en línea provisional.
export const RESERVA_ONLINE = false;

export const DOMICILIO = {
  actualizado: '31-12-2026',
  actualizadoISO: '2026-12-31',
  radiografias: RX,
  ecografias: ECO,
  comunas: ['Lampa', 'Colina', 'Quilicura', 'Tiltil'].map((nombre) => ({
    nombre,
    dias: 'Lunes a domingo, de 9:00 a 18:00',
  })),
  precios: [
    { id: 'radiografia', nombre: 'Radiografía con equipo portátil', precio: 90000, precioPrueba: null, path: '/radiografia-a-domicilio/' },
    { id: 'ecografia', nombre: 'Ecografía', precio: 90000, precioPrueba: null, path: '/ecografia-a-domicilio/' },
    { id: 'medico', nombre: 'Consulta médica programada en su domicilio', precio: 60000, precioPrueba: null, path: '/medico-a-domicilio/' },
    { id: 'paquete', nombre: 'Radiografía + ecografía', precio: 170000, precioPrueba: null, path: '/examenes-a-domicilio/' },
    { id: 'medico-radiografia', nombre: 'Consulta médica + radiografía', precio: 140000, precioPrueba: null, path: '/medico-a-domicilio/' },
    { id: 'medico-ecografia', nombre: 'Consulta médica + ecografía', precio: 140000, precioPrueba: null, path: '/medico-a-domicilio/' },
  ],
};
