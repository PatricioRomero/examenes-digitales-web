// Única fuente de precios y comunas para las cuatro páginas de atención a domicilio.
// Reemplazar todos los datos de prueba y marcadores antes de publicar.
export const DOMICILIO = {
  actualizado: '31-12-2026',
  actualizadoISO: '2026-12-31',
  comunas: ['Lampa', 'Colina', 'Quilicura', 'Tiltil'].map((nombre) => ({
    nombre,
    dias: 'Lunes a domingo, de 9:00 a 18:00',
    recargo: 'Sin recargo',
  })),
  precios: [
    { id: 'radiografia', nombre: 'Radiografía simple', precio: 90000, precioPrueba: null, detalle: '¿Incluye informe? [POR CONFIRMAR: qué incluye la radiografía]' },
    { id: 'radiografia-adicional', nombre: 'Radiografía: informe doble o examen adicional', precioPrueba: null, detalle: '[POR CONFIRMAR: diferencias entre informe doble y examen adicional]' },
    { id: 'ecografia', nombre: 'Ecografía general', precio: 90000, precioPrueba: null, detalle: '[POR CONFIRMAR: ecografías incluidas en este valor]' },
    { id: 'ecografia-otros', nombre: 'Otros tipos de ecografía', precioPrueba: null, detalle: '[POR CONFIRMAR: otros tipos de ecografía disponibles a domicilio]' },
    { id: 'medico', nombre: 'Consulta médica programada', precioPrueba: null, detalle: '[POR CONFIRMAR: qué incluye la consulta médica]' },
    { id: 'paquete', nombre: 'Paquete radiografía + ecografía', precio: 180000, precioPrueba: null, detalle: 'Radiografía y ecografía en una sola visita' },
  ],
};
