// Única fuente de precios y comunas para las páginas de atención a domicilio.
// Reemplazar los marcadores pendientes antes de publicar.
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

// Datos conservados para una futura página de consulta médica; no se publican.
export const PRECIO_MEDICO = { id: 'medico', nombre: 'Consulta médica programada', precioPrueba: null, detalle: '[POR CONFIRMAR: qué incluye la consulta médica]' };

export const DOMICILIO = {
  actualizado: '31-12-2026',
  actualizadoISO: '2026-12-31',
  radiografias: RX,
  ecografias: ECO,
  comunas: ['Lampa', 'Colina', 'Quilicura', 'Tiltil'].map((nombre) => ({
    nombre,
    dias: 'Lunes a domingo, de 9:00 a 18:00',
    recargo: 'Sin recargo',
  })),
  precios: [
    { id: 'radiografia', nombre: 'Radiografía con equipo portátil', precio: 90000, precioPrueba: null, detalle: RX.join(', ') },
    { id: 'ecografia', nombre: 'Ecografía', precio: 90000, precioPrueba: null, detalle: ECO.join('; ') + '. Todas al mismo precio por examen.' },
    { id: 'paquete', nombre: 'Paquete radiografía + ecografía', precio: 180000, precioPrueba: null, detalle: 'Radiografía y ecografía en una sola visita' },
  ],
  preparacionEco: [
    ['Abdominal y renal', 'Ayuno de 4 horas como mínimo. No suspenda la metformina ni otros medicamentos habituales, salvo indicación de su médico.'],
    ['Pelviana transabdominal y renal', 'Presentarse con la vejiga llena.'],
    ['Mamaria; tiroides y partes blandas de cuello; musculoesquelética; Doppler venoso de extremidades inferiores', 'Sin preparación especial.'],
  ],
};
