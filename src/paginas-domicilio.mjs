// Páginas de atención a domicilio. Vista previa en staging: publicar solo con aprobación.
import { DOMICILIO, RESERVA_ONLINE } from './domicilio-datos.mjs';

export const DOM_LINKS = [
  ['Exámenes a Domicilio', '/examenes-a-domicilio/'],
  ['Radiografía a Domicilio', '/radiografia-a-domicilio/'],
  ['Ecografía a Domicilio', '/ecografia-a-domicilio/'],
  ['Consulta Médica a Domicilio', '/medico-a-domicilio/'],
];
export const PORTAL = 'https://ris.examenesdigitales.cl/portal';

const A = (href, text) => '<a href="' + href + '" class="dom-link">' + text + '</a>';
const comunas = DOMICILIO.comunas.map((c) => c.nombre);
const listaComunas = comunas.slice(0, -1).join(', ') + ' y ' + comunas[comunas.length - 1];
const dato = (id) => DOMICILIO.precios.find((p) => p.id === id);
const formato = (id) => '$' + dato(id).precio.toLocaleString('es-CL');
const valor = (id) => '<span class="dom-precio dom-precio-final"><strong>' + formato(id) + '</strong></span>';
const precioTexto = (id) => '<p class="dom-precio-ref"><strong>' + dato(id).nombre + ':</strong> ' + valor(id) + ' · ' + A('#precios', 'Ver todos los precios') + '</p>';
const region = { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' };
const oferta = (SITE, p) => ({
  '@type': 'Offer',
  '@id': SITE + '/examenes-a-domicilio/#precio-' + p.id,
  name: p.nombre,
  price: String(p.precio),
  priceCurrency: 'CLP',
  url: SITE + p.path + '#precios',
  areaServed: region,
  seller: { '@id': SITE + '/#organizacion' },
});

export function catalogoDomicilio(SITE) {
  return {
    '@type': 'OfferCatalog',
    '@id': SITE + '/examenes-a-domicilio/#catalogo',
    name: 'Servicios a domicilio de Exámenes Digitales',
    itemListElement: DOMICILIO.precios.map((p) => oferta(SITE, p)),
  };
}

export function tablaDomicilio() {
  return '<div class="dom-tabla-wrap"><table class="dom-tabla dom-tabla-precios">' +
    '<caption>Precios de atención a domicilio</caption>' +
    '<thead><tr><th scope="col">Prestación</th><th scope="col">Precio</th></tr></thead><tbody>' +
    DOMICILIO.precios.map((p) => '<tr><th scope="row">' + A(p.path, p.nombre) + '</th><td data-label="Precio">' + valor(p.id) + '</td></tr>').join('') +
    '</tbody></table></div><p>Sin recargo por traslado en toda la Región Metropolitana.</p>';
}

export function crearPaginasDomicilio({ SITE, hero }) {
  const HUB = '/examenes-a-domicilio/';
  const RX = '/radiografia-a-domicilio/';
  const ECO = '/ecografia-a-domicilio/';
  const MED = '/medico-a-domicilio/';
  const OPS = '/operativos-empresas-instituciones/';
  const toma = 'Los exámenes los realiza un Tecnólogo Médico de Exámenes Digitales. Nuestro equipo viste uniforme burdeo.';
  const informe = 'Los informes son redactados por un Tecnólogo Médico y firmados por un médico.';
  const avisoOrden = 'Como no se exige orden médica, un Tecnólogo Médico revisa y justifica su solicitud antes de confirmar la visita.';
  const detalleCoordinacion = 'Le explicamos todos los detalles cuando nos contacte para coordinar su visita.';
  const sinRecargo = 'Atendemos en toda la Región Metropolitana, sin recargo por traslado.';
  const contacto = '<p>Puede escribirnos por WhatsApp al <a class="dom-link" href="https://wa.me/56999187629" target="_blank" rel="noopener noreferrer">+56 9 9918 7629</a> o llamar al ' + A('tel:+56930168791', '+56 9 3016 8791') + '. ' +
    (RESERVA_ONLINE ? 'También puede revisar el estado de la ' + A('#reserva-en-linea', 'reserva en línea') + '.' : '') + '</p>';
  const procesoPara = (actual) => ['como-solicitar', 'Cómo solicitar la atención', '<ol class="dom-steps">' +
    '<li><h3>Contáctenos</h3><p>Indíquenos por WhatsApp o por teléfono el servicio que necesita y la comuna donde se encuentra el paciente.</p></li>' +
    '<li><h3>Coordinamos su visita</h3><p>' + detalleCoordinacion + '</p></li>' +
    '<li><h3>Reciba la visita</h3><p>' + (actual === MED ? 'La consulta médica programada se realiza en su domicilio en la fecha y hora acordadas.' : 'Un Tecnólogo Médico de Exámenes Digitales acudirá a su domicilio en la fecha y hora acordadas.') + '</p></li>' +
    '</ol><p>' + (actual === MED ? 'Si además solicita una radiografía o una ecografía: ' + avisoOrden.charAt(0).toLowerCase() + avisoOrden.slice(1) : avisoOrden) + '</p>' + contacto];
  const listaRx = 'tórax, extremidades, cadera y pelvis, columna, cavum y senos paranasales';
  const ul = (items) => '<ul>' + items.map((e) => '<li>' + e + '</li>').join('') + '</ul>';
  const tarjetaRx = '<div class="dom-card"><h3>Radiografías con equipo portátil</h3><p>' + valor('radiografia') + '</p>' + ul(DOMICILIO.radiografias) + '</div>';
  const tarjetaEco = '<div class="dom-card"><h3>Ecografías a domicilio</h3><p>' + valor('ecografia') + '</p>' + ul(DOMICILIO.ecografias) + '</div>';
  const tarjetaMed = '<div class="dom-card"><h3>Consulta médica a domicilio</h3><p>' + valor('medico') + '</p><p>Consulta médica programada en su domicilio.</p>' + A(MED, 'Conozca la consulta médica a domicilio') + '</div>';
  const servicios = (actual) => [actual === HUB || actual === MED ? 'servicios' : 'disponibles', 'Servicios que realizamos a domicilio',
    '<div class="dom-grid">' + tarjetaRx + tarjetaEco + (actual === HUB ? tarjetaMed : '') + '</div>' +
    (actual === HUB ? '<ul class="dom-related"><li>' + A(RX, 'Conozca la radiografía a domicilio') + '</li><li>' + A(ECO, 'Conozca la ecografía a domicilio') + '</li></ul>' :
      '<p>También puede solicitar una ' + A(MED, 'consulta médica a domicilio') + ' junto con una radiografía o una ecografía.</p>')];
  const pacientes = ['pacientes', 'Atención a pacientes postrados', '<p>Atendemos a pacientes postrados, adultos mayores, personas con movilidad reducida y pacientes que prefieren atenderse en casa. Llevamos la atención hasta el domicilio para evitar que el paciente tenga que trasladarse.</p>'];
  const instituciones = ['instituciones', 'Residencias e instituciones', '<p>También ofrecemos radiografías y ecografías para residencias e instituciones.</p><p><strong>' + A(OPS, '¿Residencia o institución? Cotice un convenio') + '</strong></p>'];
  const precios = ['precios', 'Precios y combinaciones', '<p>Puede combinar servicios en una misma visita.</p>__TABLA__'];
  const cobertura = ['comunas', 'Cobertura y horarios', '<p>' + sinRecargo + '</p><p>Nuestra zona base comprende ' + listaComunas + '.</p><p>Horario de atención: lunes a domingo, de 9:00 a 18:00. Estamos disponibles cuando lo necesiten.</p>'];
  const portal = '<p><a class="dom-btn dom-btn-dark" href="' + PORTAL + '">Ingresar al Portal Paciente</a></p>';
  const profesional = ['resultados', 'Quién realiza los exámenes y quién informa', '<p>' + toma + '</p><p>' + informe + '</p><p>Los resultados de sus exámenes están disponibles en línea mediante el RIS y el portal de pacientes de examenesdigitales.cl.</p>' + portal];
  const confianza = ['por-que-elegirnos', 'Experiencia, profesionalismo y tecnología', '<div class="dom-grid dom-grid-3">' +
    '<div class="dom-card"><h3>Equipo profesional</h3><p>Tecnólogos Médicos de Exámenes Digitales realizan sus exámenes con uniforme burdeo. Los informes de imagenología son firmados por un médico.</p></div>' +
    '<div class="dom-card"><h3>Tecnología digital</h3><p>Utilizamos equipos digitales portátiles a domicilio. Sus resultados están disponibles en línea mediante el RIS.</p></div>' +
    '<div class="dom-card"><h3>Respaldo de Exámenes Digitales</h3><p>Contamos con el <strong>Sello Empresa Mujer</strong>, una ' + A('/mamografia-movil/', 'clínica móvil de mamografía') + ' y ' + A(OPS, 'operativos para empresas e instituciones') + '.</p></div>' +
    '</div>'];
  const faqsComunes = [
    ['¿Dónde y en qué horarios atienden?', sinRecargo + ' El horario es de lunes a domingo, de 9:00 a 18:00. Estamos disponibles cuando lo necesiten.'],
    ['¿Atienden a pacientes postrados?', 'Sí, atendemos a pacientes postrados en su domicilio.'],
    ['¿Se pueden realizar varios exámenes en una misma visita?', 'Sí. La radiografía y la ecografía en una misma visita tienen un valor de ' + formato('paquete') + '.'],
    ['¿Necesito una orden médica?', avisoOrden],
    ['¿Cómo coordino la visita?', 'Escríbanos por WhatsApp al +56 9 9918 7629 o llámenos al +56 9 3016 8791. ' + detalleCoordinacion],
    ['¿Cómo recibo los resultados?', 'Los resultados están disponibles en línea mediante el RIS y el portal de pacientes de examenesdigitales.cl.'],
  ];
  const definicion = (path, short, title, description, consulta, precio, secciones, faqs) => ({
    path, short, service: short, title, description, h1: short + ' en la Región Metropolitana',
    msg: 'Buenos días. Quisiera consultar por ' + consulta + ' a domicilio en la comuna de…',
    lead: path === MED
      ? 'Exámenes Digitales ofrece consulta médica programada en su domicilio por ' + formato(precio) + '. ' + sinRecargo + ' Atendemos de lunes a domingo, de 9:00 a 18:00, y estamos disponibles cuando lo necesiten.'
      : 'Exámenes Digitales realiza ' + consulta + ' a domicilio' + (path === HUB ? ', además de consultas médicas programadas en su hogar' : ' con equipos digitales portátiles') + '. ' + sinRecargo + ' Atendemos de lunes a domingo, de 9:00 a 18:00, y estamos disponibles cuando lo necesiten.',
    precios: precio,
    sections: secciones,
    faqs,
  });
  const examen = (path) => [servicios(path), pacientes, precios, procesoPara(path), profesional, confianza, cobertura, instituciones];

  const defs = [
    definicion(HUB, 'Exámenes a domicilio',
      'Exámenes y Consulta Médica a Domicilio | Exámenes Digitales',
      'Radiografías, ecografías y consulta médica a domicilio en toda la Región Metropolitana, sin recargo. De lunes a domingo de 9:00 a 18:00.',
      'radiografías y ecografías', null, examen(HUB), faqsComunes),
    definicion(RX, 'Radiografía a domicilio',
      'Radiografía Portátil a Domicilio | Exámenes Digitales',
      'Radiografía con equipo digital portátil a domicilio en toda la Región Metropolitana, sin recargo. Valor: ' + formato('radiografia') + '. Coordine por WhatsApp.',
      'radiografías', 'radiografia', examen(RX),
      [['¿Qué radiografías realizan a domicilio?', 'Con equipo portátil realizamos radiografías de ' + listaRx + '.'], ...faqsComunes]),
    definicion(ECO, 'Ecografía a domicilio',
      'Ecografía a Domicilio en la RM | Exámenes Digitales',
      'Ecografías a domicilio en toda la Región Metropolitana, sin recargo. Valor: ' + formato('ecografia') + '. Atendemos a pacientes postrados. Coordine por WhatsApp.',
      'ecografías', 'ecografia', examen(ECO),
      [['¿Qué ecografías realizan a domicilio?', 'Realizamos estas ecografías a domicilio: ' + DOMICILIO.ecografias.join('; ') + '.'], ...faqsComunes]),
    definicion(MED, 'Consulta médica a domicilio',
      'Consulta Médica a Domicilio en la RM | Exámenes Digitales',
      'Consulta médica programada en su domicilio en toda la Región Metropolitana, sin recargo. Valor: ' + formato('medico') + '. Coordine su visita por WhatsApp.',
      'una consulta médica', 'medico',
      [
        ['servicios', 'Consulta médica programada en su domicilio', '<p>Ofrecemos consulta médica programada en su domicilio a pacientes que necesitan o prefieren atenderse en casa, incluidos los pacientes postrados.</p>' + precioTexto('medico')],
        ['coordinacion', 'Consulta médica y exámenes en la misma visita', '<p>Puede combinar su consulta con una ' + A(RX, 'radiografía a domicilio') + ' por ' + formato('medico-radiografia') + ' o con una ' + A(ECO, 'ecografía a domicilio') + ' por ' + formato('medico-ecografia') + '.</p><div class="dom-grid">' + tarjetaRx + tarjetaEco + '</div>'],
        precios,
        procesoPara(MED),
        ['resultados', 'Exámenes combinados con la consulta', '<p>' + toma + '</p><p>Si solicita una radiografía o una ecografía: ' + informe.charAt(0).toLowerCase() + informe.slice(1) + '</p>' + portal],
        confianza,
        cobertura,
        instituciones,
      ],
      [
        ['¿Cuánto cuesta la consulta médica a domicilio?', 'La consulta médica programada en su domicilio tiene un valor de ' + formato('medico') + '. ' + sinRecargo],
        ['¿Puedo solicitar la consulta y un examen en la misma visita?', 'Sí. La consulta médica con radiografía tiene un valor de ' + formato('medico-radiografia') + ', y la consulta médica con ecografía, de ' + formato('medico-ecografia') + '.'],
        faqsComunes[0], faqsComunes[1], faqsComunes[4],
        ['¿Es un servicio de urgencia?', 'No. Este es un servicio de atención programada. Ante una emergencia, acuda a un servicio de urgencia o llame al SAMU al ' + A('tel:131', '131') + '.'],
      ]),
  ];

  return defs.map((d) => {
    const url = SITE + d.path;
    const wa = 'https://wa.me/56999187629?text=' + encodeURIComponent(d.msg);
    const waEsc = wa.replace(/&/g, '&amp;');
    const acciones = (final = false) => `<div class="dom-actions">
<a class="dom-btn dom-btn-wa" href="${waEsc}" target="_blank" rel="noopener noreferrer">WhatsApp +56 9 9918 7629</a>
<a class="dom-btn ${final ? 'dom-btn-outline' : 'dom-btn-light'}" href="tel:+56930168791">Llamar al +56 9 3016 8791</a>
${RESERVA_ONLINE ? '<div class="dom-reserva-btn"><a class="dom-btn dom-btn-provisional" href="#reserva-en-linea">Reservar en línea</a><small>Provisional · Próximamente</small></div>' : ''}
</div>`;
    const crumbs = [['Inicio', '/'], ...(d.path === HUB ? [[d.short, null]] : [['Exámenes a domicilio', HUB], [d.short, null]])];
    let cabecera = hero({ badge: 'Atención a domicilio', h1: d.h1, lead: d.lead, breadcrumb: crumbs });
    const antes = cabecera;
    cabecera = cabecera.replace(/<div class="flex flex-col sm:flex-row gap-4 mt-10">[\s\S]*?<\/div>/, acciones());
    if (cabecera === antes) throw new Error('No se encontraron los botones del inicio de la página ' + d.path);

    const secciones = d.sections.map(([id, titulo, contenido], i) => `
    <section id="${id}" class="dom-section ${i % 2 === 0 ? 'dom-white' : 'dom-gray'}">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>${titulo}</h2>
        ${contenido.replace('__TABLA__', () => tablaDomicilio())}
      </div>
    </section>`).join('\n');

    const relacionados = DOM_LINKS.filter(([, p]) => p !== d.path).map(([t, p]) => `<li>${A(p, t)}</li>`).join('\n');
    const body = `<main class="domicilio" data-domicilio="${d.path}">
${cabecera}
<div class="dom-borrador" role="note"><div class="container mx-auto px-4 md:px-8"><strong>Vista previa – no publicar:</strong> esta versión se encuentra en el sitio de pruebas.</div></div>
${secciones}
    <section id="preguntas-frecuentes" class="dom-section dom-white">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Preguntas frecuentes</h2>
        <div class="dom-faqs">${d.faqs.map(([q, a]) => `<article><h3>${q}</h3><p>${a}</p></article>`).join('\n')}</div>
      </div>
    </section>
${RESERVA_ONLINE ? `    <section id="reserva-en-linea" class="dom-section dom-gray">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Reserva en línea</h2>
        <div class="dom-aviso"><p><strong>Provisional – Próximamente.</strong> La reserva en línea de atención a domicilio aún no está disponible. Este enlace se reemplazará cuando se habilite la reserva con pago.</p>
        <p>Mientras tanto, puede solicitar su atención mediante WhatsApp o por teléfono.</p></div>
      </div>
    </section>` : ''}
    <section class="dom-section dom-white">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Otros servicios y accesos</h2>
        <ul class="dom-related">
          ${relacionados}
          <li>${A(OPS, 'Operativos para empresas e instituciones')}</li>
          ${d.path === HUB ? '' : `<li>${A(HUB + '#instituciones', 'Información para residencias e instituciones')}</li>`}
          <li>${A(PORTAL, 'Portal Paciente: ver mis resultados')}</li>
        </ul>
      </div>
    </section>
    <section class="dom-section dom-final">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Solicite su atención a domicilio</h2>
        <p>Indíquenos qué servicio necesita y en qué comuna se encuentra el paciente. ${detalleCoordinacion}</p>
        ${acciones(true)}
      </div>
    </section>
</main>
`;
    const graph = [
      { '@type': 'MedicalWebPage', '@id': url + '#pagina', url, name: d.title, description: d.description, inLanguage: 'es-CL', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': SITE + '/#organizacion' }, mainEntity: { '@id': url + '#servicio' }, breadcrumb: { '@id': url + '#ruta' } },
      { '@type': 'BreadcrumbList', '@id': url + '#ruta', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: p ? SITE + p : url })) },
      {
        '@type': 'Service', '@id': url + '#servicio', name: d.service, serviceType: d.service, description: d.description, url,
        provider: { '@id': SITE + '/#organizacion' },
        areaServed: region,
        ...(d.precios ? { offers: oferta(SITE, dato(d.precios)), hasOfferCatalog: {
          '@type': 'OfferCatalog', name: 'Precios de atención a domicilio',
          itemListElement: DOMICILIO.precios.map((p) => oferta(SITE, p)),
        } } : { hasOfferCatalog: catalogoDomicilio(SITE) }),
      },
    ];
    return {
      out: d.path.slice(1) + 'index.html',
      domicilio: { wa: waEsc },
      head: { title: d.title, description: d.description, canonical: url, jsonld: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2) },
      body,
    };
  });
}
