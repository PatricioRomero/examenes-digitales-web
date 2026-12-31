// Páginas de atención a domicilio. Vista previa: no publicar mientras existan marcadores.
import { DOMICILIO } from './domicilio-datos.mjs';

export const DOM_LINKS = [
  ['Exámenes a Domicilio', '/examenes-a-domicilio/'],
  ['Radiografía a Domicilio', '/radiografia-a-domicilio/'],
  ['Ecografía a Domicilio', '/ecografia-a-domicilio/'],
  ['Consulta Médica a Domicilio', '/medico-a-domicilio/'],
];
export const PORTAL = 'https://ris.examenesdigitales.cl/portal';

const P = (t) => `<mark class="dom-pendiente">[${t}]</mark>`;
const A = (href, text) => `<a href="${href}" class="dom-link">${text}</a>`;
const precioFinal = (n) => `<span class="dom-precio dom-precio-final"><strong>$${n.toLocaleString('es-CL')}</strong></span>`;
const precioPrueba = (n) => `<span class="dom-precio"><strong>$${n.toLocaleString('es-CL')}</strong><span>PRECIO DE PRUEBA – no vigente</span></span>`;
const comunas = DOMICILIO.comunas.map((c) => c.nombre);
const listaComunas = comunas.length > 1 ? comunas.slice(0, -1).join(', ') + ' y ' + comunas[comunas.length - 1] : comunas.join('');
const precio = (id) => {
  const x = DOMICILIO.precios.find((p) => p.id === id);
  return x;
};

export function catalogoDomicilio(SITE) {
  const servicios = [
    ['Radiografía a domicilio', '/radiografia-a-domicilio/'],
    ['Ecografía a domicilio', '/ecografia-a-domicilio/'],
    ['Consulta médica a domicilio', '/medico-a-domicilio/'],
  ];
  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE}/examenes-a-domicilio/#catalogo`,
    name: 'Servicios a domicilio de Exámenes Digitales',
    itemListElement: servicios.map(([name, p]) => ({ '@type': 'Service', '@id': `${SITE}${p}#servicio`, name, serviceType: name, url: `${SITE}${p}` })),
  };
}

export function tablaDomicilio() {
  const fila = (a, b, c, la, lb, lc) => `<tr><th scope="row">${a}</th><td data-label="${lb}">${b}</td><td data-label="${lc}">${c}</td></tr>`;
  const marcar = (s) => s.replace(/\[([^\]]+)\]/g, (_, t) => P(t));
  return `<div class="dom-tabla-wrap">
<table class="dom-tabla">
<caption>Precios y comunas de atención a domicilio<br><span>Fecha de actualización: <time datetime="${DOMICILIO.actualizadoISO}">${DOMICILIO.actualizado}</time></span></caption>
<thead><tr><th scope="col">Prestación</th><th scope="col">Precio por paciente</th><th scope="col">Detalle</th></tr></thead>
<tbody>
${DOMICILIO.precios.map((p) => fila(p.nombre, p.precio != null ? precioFinal(p.precio) : p.precioPrueba == null ? P('POR DEFINIR: precio') : precioPrueba(p.precioPrueba), marcar(p.detalle), '', 'Precio', 'Detalle')).join('\n')}
</tbody>
<tbody>
<tr><th scope="col">Comuna de cobertura inicial</th><th scope="col">Recargo por traslado</th><th scope="col">Días y horarios</th></tr>
${DOMICILIO.comunas.map((c) => fila(c.nombre, c.recargo == null ? P(`POR CONFIRMAR: recargo en ${c.nombre}`) : c.recargo, c.dias == null ? P(`POR CONFIRMAR: días y horarios en ${c.nombre}`) : c.dias, '', 'Recargo por traslado', 'Días y horarios')).join('\n')}
</tbody>
</table>
</div>
<p><strong>Vista previa:</strong> los precios marcados «POR DEFINIR» aún no están fijados.</p>`;
}

export function crearPaginasDomicilio({ SITE, hero }) {
  const HUB = '/examenes-a-domicilio/';
  const RX = '/radiografia-a-domicilio/';
  const ECO = '/ecografia-a-domicilio/';
  const MED = '/medico-a-domicilio/';
  const OPS = '/operativos-empresas-instituciones/';
  const precioRef = (id) => {
    const p = precio(id);
    return `<p><strong>${p.nombre}:</strong> ${p.precio != null ? precioFinal(p.precio) : p.precioPrueba == null ? P('POR DEFINIR: precio') : precioPrueba(p.precioPrueba)} · ${A('#precios', 'Ver la tabla de precios y comunas')}.</p>`;
  };
  const horarios = `<p>La cobertura inicial comprende las comunas de ${listaComunas}, en la Región Metropolitana. ${P('POR CONFIRMAR: comunas definitivas')}.</p>
<p>Horarios de atención a domicilio: lunes a domingo, de 9:00 a 18:00.</p>
<p>En estas comunas no hay recargo por traslado. Consulte los días por comuna en ${A('#comunas', 'la tabla de precios y comunas')}. Si su comuna no aparece, consúltenos antes de agendar.</p>`;
  const minimos = `<p>Los mínimos publicados para los operativos institucionales no se aplican a pacientes individuales que solicitan atención a domicilio. ${P('POR CONFIRMAR: mínimos institucionales para pacientes a domicilio')}</p>`;
  const resultados = `<p>Exámenes Digitales dispone de un sistema RIS-PACS y de un portal de pacientes para imágenes e informes. Para la atención a domicilio, los resultados se entregarán mediante ${P('POR CONFIRMAR: canal de entrega de resultados')}.</p>
<p><a class="dom-btn dom-btn-dark" href="${PORTAL}">Ingresar al Portal Paciente</a></p>`;

  const defs = [
    {
      path: HUB, short: 'Exámenes a domicilio', service: 'Exámenes a domicilio',
      title: 'Exámenes a Domicilio en Santiago RM | Exámenes Digitales',
      description: 'Radiografía, ecografía y consulta médica a domicilio en la Región Metropolitana. Revise las comunas de atención y solicite su hora por WhatsApp.',
      h1: 'Exámenes a domicilio en la Región Metropolitana',
      msg: 'Buenos días. Quisiera consultar por exámenes a domicilio en la comuna de…',
      lead: `Exámenes Digitales SpA realiza radiografías, ecografías y consultas médicas a domicilio en la Región Metropolitana, con cobertura inicial en ${listaComunas}. Es un servicio de imagenología y consulta médica para pacientes que necesitan o prefieren atenderse en su casa. Para solicitarlo, escríbanos por WhatsApp e indíquenos su comuna.`,
      sections: [
        ['presentacion', 'Imagenología y consulta médica en su hogar', `<p>Exámenes Digitales SpA realiza radiografías, ecografías y consultas médicas a domicilio en la Región Metropolitana. Ofrecemos exámenes a domicilio en Lampa, exámenes a domicilio en Colina, exámenes a domicilio en Quilicura y exámenes a domicilio en Tiltil.</p><p>Inicio del servicio: ${P('POR CONFIRMAR: fecha exacta de lanzamiento')}.</p>`],
        ['servicios', 'Servicios a domicilio', `<div class="dom-grid">
<a class="dom-card" href="${RX}"><h3>Radiografía a domicilio</h3><p>Radiografía digital en su casa con equipo portátil.</p><span>Ver radiografía a domicilio →</span></a>
<a class="dom-card" href="${ECO}"><h3>Ecografía a domicilio</h3><p>Ecografía o ecotomografía para pacientes que se atienden en su casa.</p><span>Ver ecografía a domicilio →</span></a>
<a class="dom-card" href="${MED}"><h3>Consulta médica a domicilio</h3><p>Consulta médica programada en el domicilio del paciente.</p><span>Ver consulta médica a domicilio →</span></a>
</div><p>Electrocardiograma a domicilio: ${P('POR CONFIRMAR: disponibilidad de electrocardiograma')}.</p>`],
        ['pacientes', '¿A quién está dirigido?', `<p>La atención a domicilio está dirigida a adultos mayores, pacientes con movilidad reducida y pacientes que prefieren atenderse en casa.</p>${minimos}`],
        ['como-solicitar', 'Cómo solicitar la atención', `<ol class="dom-steps">
<li><h3>Escriba por WhatsApp</h3><p>Indíquenos el servicio que necesita y la comuna donde se realizará la atención.</p></li>
<li><h3>Reciba la confirmación</h3><p>Le confirmaremos el valor y la preparación necesaria.</p></li>
<li><h3>Reciba la visita</h3><p>El equipo acudirá al domicilio en la fecha y hora acordadas.</p></li>
</ol><p>Puede solicitar la atención por WhatsApp al +56 9 9918 7629 o llamar al +56 9 3016 8791. También puede revisar el estado de la ${A('#reserva-en-linea', 'reserva en línea')}.</p>`],
        ['precios', 'Precios', `<p>El paquete de radiografía y ecografía en una sola visita tiene un valor de ${precioFinal(precio('paquete').precio)}.</p>__TABLA__`],
        ['comunas', 'Comunas de atención, días y recargos', horarios],
        ['resultados', 'Entrega de imágenes e informes', resultados],
        ['instituciones', 'Residencias, ELEAM y derivación de pacientes', `<p>Las residencias, los establecimientos de larga estadía para adultos mayores (ELEAM), las empresas de hospitalización domiciliaria y los profesionales que derivan pacientes pueden consultarnos para coordinar la atención.</p>
<p>Condiciones para instituciones y derivación: ${P('POR CONFIRMAR: condiciones y tarifas para residencias e instituciones')}.</p>
<p>Si necesita coordinar un operativo de salud para su empresa o institución, revise nuestros ${A(OPS, 'operativos para empresas e instituciones')} y la página de ${A('/ecografia-en-terreno/', 'ecografía en terreno')}.</p>`],
      ],
      faqs: [
        ['¿En qué comunas atienden?', `Atendemos en ${P('comunas confirmadas')}. La cobertura inicial prevista comprende ${listaComunas}. Si su comuna no aparece, consúltenos antes de agendar.`],
        ['¿Cuánto cuesta la atención?', `Los valores están en la tabla de esta página. La radiografía simple cuesta <strong>$90.000</strong>, la ecografía general <strong>$90.000</strong> y el paquete de ambos exámenes en una sola visita <strong>$180.000</strong>. En Lampa, Colina, Quilicura y Tiltil no hay recargo por traslado.`],
        ['¿Se pueden realizar varios exámenes en una misma visita?', `Sí. Puede realizarse una radiografía y una ecografía en una misma visita. El paquete de ambos exámenes cuesta <strong>$180.000</strong>.`],
        ['¿Necesito una orden médica?', 'No. No se exige orden médica para radiografía ni para ecografía.'],
        ['¿Atienden por Fonasa o Isapre?', `La atención es únicamente particular. Entregamos una boleta para que el paciente solicite el reembolso a su Fonasa o Isapre. No utilizamos bonos.`],
        ['¿Cómo recibo los resultados?', `Las imágenes e informes de radiografía y ecografía se entregan mediante ${P('canal confirmado')}, en un plazo de ${P('plazo confirmado')}.`],
      ],
    },
    {
      path: RX, short: 'Radiografía a domicilio', service: 'Radiografía a domicilio',
      title: 'Radiografía a Domicilio en Santiago RM | Exámenes Digitales',
      description: 'Radiografía digital a domicilio con equipo portátil en la Región Metropolitana. Consulte comunas, requisitos y solicite su hora por WhatsApp.',
      h1: 'Radiografía a domicilio en Santiago y la Región Metropolitana',
      msg: 'Buenos días. Quisiera consultar por radiografía a domicilio en la comuna de…',
      lead: `Exámenes Digitales realiza radiografías digitales a domicilio con equipo portátil en la Región Metropolitana, con cobertura inicial en ${listaComunas}. Para solicitar rayos X a domicilio, escriba por WhatsApp al +56 9 9918 7629 e indíquenos su comuna. También puede llamar al +56 9 3016 8791.`,
      sections: [
        ['presentacion', 'Radiografía digital con equipo portátil', `<p>La radiografía a domicilio permite realizar un examen de rayos X en la casa del paciente mediante un equipo portátil. Las imágenes se obtienen de forma digital, lo que evita que el paciente deba trasladarse para realizarse el examen.</p><p>Equipo destinado a las visitas: ${P('POR CONFIRMAR: equipo de rayos X portátil')}.</p>`],
        ['disponibles', 'Radiografías disponibles y pacientes postrados', `<p>Los rayos X disponibles a domicilio dependerán de la capacidad del equipo: ${P('POR CONFIRMAR: radiografías disponibles')}.</p><p>Atención a pacientes postrados: ${P('POR CONFIRMAR: condiciones para atender a pacientes postrados')}.</p>`],
        ['precios', 'Precio de la radiografía a domicilio', `${precioRef('radiografia')}${precioRef('radiografia-adicional')}__TABLA__`],
        ['requisitos', 'Requisitos para la radiografía', `<p>No se exige orden médica para realizarse una radiografía.</p><p><strong>Aviso de seguridad:</strong> si existe posibilidad de embarazo, avísenos antes de realizarse la radiografía.</p>`],
        ['preparacion', 'Cómo prepararse y condiciones del domicilio', `<p>Preparación del paciente: ${P('POR CONFIRMAR: preparación para la radiografía')}.</p><p>Lo que necesita el profesional en el domicilio: ${P('POR CONFIRMAR: espacio, acceso y condiciones del domicilio')}.</p>`],
        ['resultados', 'Quién realiza el examen y entrega del informe', `<p>Toma del examen: ${P('POR CONFIRMAR: profesional que realiza la radiografía')}.</p><p>Informe: ${P('POR CONFIRMAR: profesional que informa la radiografía')}. Plazo de entrega: ${P('POR CONFIRMAR: plazo del informe de radiografía')}.</p>${resultados}`],
        ['comunas', 'Comunas y horarios', horarios + minimos],
      ],
      faqs: [
        ['¿Qué radiografías realizan a domicilio?', `Realizamos ${P('lista confirmada')}. Indíquenos qué radiografía necesita para confirmar si el examen puede hacerse en su casa. No se exige orden médica.`],
        ['¿Pueden atender a un paciente postrado?', `${P('Respuesta confirmada.')} Indíquenos su condición de movilidad al solicitar la hora.`],
        ['¿Necesita preparación?', P('Indicaciones confirmadas.')],
        ['¿Cuándo recibo el informe?', `${P('Plazo confirmado')}, mediante ${P('canal confirmado')}.`],
        ['¿El valor incluye el informe?', P('Detalle confirmado.')],
      ],
    },
    {
      path: ECO, short: 'Ecografía a domicilio', service: 'Ecografía a domicilio',
      title: 'Ecografía a Domicilio en Santiago | Exámenes Digitales',
      description: 'Ecografía a domicilio en Santiago y la Región Metropolitana. Conozca los exámenes disponibles, su preparación y cómo solicitar una hora en casa.',
      h1: 'Ecografía a domicilio en Santiago y la Región Metropolitana',
      msg: 'Buenos días. Quisiera consultar por ecografía a domicilio en la comuna de…',
      lead: `Exámenes Digitales realiza ecografías a domicilio con equipo portátil en la Región Metropolitana, con cobertura inicial en ${listaComunas}. La ecografía domiciliaria permite atender a pacientes en su casa. Para solicitar una hora, escriba por WhatsApp al +56 9 9918 7629 o llame al +56 9 3016 8791.`,
      sections: [
        ['presentacion', 'Ecografía portátil en su domicilio', `<p>Llevamos un ecógrafo portátil hasta el domicilio para realizar la ecografía o ecotomografía. Equipo destinado a estas visitas: ${P('POR CONFIRMAR: ecógrafo para atención a domicilio')}.</p>`],
        ['disponibles', 'Tipos de ecografía disponibles a domicilio', `<p>Ecografías que se realizan en casa: ${P('POR CONFIRMAR: lista de ecografías disponibles a domicilio')}.</p><p>Ecografía Doppler: ${P('POR CONFIRMAR: disponibilidad de Doppler a domicilio')}.</p><p>Antes de agendar, confírmenos el examen que necesita para verificar si puede realizarse en su domicilio.</p>`],
        ['preparacion', 'Preparación según el tipo de ecografía', `<div class="dom-tabla-wrap"><table class="dom-tabla dom-prep"><caption>Preparación para ecografía a domicilio, pendiente de aprobación</caption><thead><tr><th scope="col">Tipo de examen</th><th scope="col">Preparación</th></tr></thead><tbody><tr><th scope="row">${P('POR CONFIRMAR: tipo de ecografía')}</th><td data-label="Preparación">${P('POR CONFIRMAR: preparación aprobada por Patricio')}</td></tr></tbody></table></div>`],
        ['precios', 'Precios de ecografía a domicilio', `${precioRef('ecografia')}${precioRef('ecografia-otros')}__TABLA__`],
        ['resultados', 'Profesional que realiza el examen y resultados', `<p>Quién realiza la ecografía: ${P('POR CONFIRMAR: profesional que realiza la ecografía')}.</p><p>Quién informa el examen: ${P('POR CONFIRMAR: profesional que informa la ecografía')}. Plazo: ${P('POR CONFIRMAR: plazo del informe de ecografía')}.</p>${resultados}`],
        ['comunas', 'Comunas y horarios', horarios + minimos],
        ['nota-instituciones', 'Atención para instituciones', `<p>Si necesita ecografías para una empresa o institución, puede organizar operativos en terreno. Encontrará la información institucional en nuestra página de ${A('/ecografia-en-terreno/', 'ecografía en terreno')}.</p>`],
      ],
      faqs: [
        ['¿Qué ecografías realizan a domicilio?', P('Lista confirmada.')],
        ['¿Debo ir en ayunas?', `Depende del examen. Le enviaremos las indicaciones de preparación al confirmar su hora. ${P('Ajustar a la tabla aprobada.')}`],
        ['¿Necesito orden médica?', 'No. No se exige orden médica para realizarse una ecografía.'],
        ['¿Quién realiza la ecografía?', P('Profesión y modalidad confirmadas.')],
        ['¿Cuándo recibo el informe?', P('Plazo confirmado.')],
        ['¿Realizan ecografías para empresas o instituciones?', `Sí. Consulte nuestra página de ${A('/ecografia-en-terreno/', 'ecografía en terreno')}.`],
      ],
    },
    {
      path: MED, short: 'Consulta médica a domicilio', service: 'Consulta médica a domicilio',
      title: 'Consulta Médica a Domicilio en la RM | Exámenes Digitales',
      description: 'Consulta médica a domicilio en la Región Metropolitana con Exámenes Digitales. Revise la cobertura y consulte disponibilidad por WhatsApp.',
      h1: 'Consulta médica a domicilio en la Región Metropolitana',
      msg: 'Buenos días. Quisiera consultar por una consulta médica a domicilio en la comuna de…',
      lead: `Exámenes Digitales ofrece consulta médica programada a domicilio en la Región Metropolitana, con cobertura inicial en ${listaComunas}. Este servicio de médico a domicilio está dirigido a pacientes que prefieren o necesitan atenderse en su casa. Para consultar disponibilidad, escriba por WhatsApp al +56 9 9918 7629 o llame al +56 9 3016 8791.`,
      sections: [
        ['presentacion', 'Consulta médica programada a domicilio', `<p>La consulta médica se realiza de forma programada en el domicilio del paciente. Qué incluye: ${P('POR CONFIRMAR: contenido de la consulta médica')}.</p>`],
        ['comunas', 'Horarios y comunas', horarios + minimos],
        ['medicos', 'Médicos que realizan la atención', `<p>Profesionales médicos: ${P('POR CONFIRMAR: médicos que atienden, con su autorización para publicar sus datos')}.</p>`],
        ['precios', 'Precio y medios de pago', `${precioRef('medico')}<p>Medios de pago: ${P('POR CONFIRMAR: medios de pago')}.</p>__TABLA__`],
        ['coordinacion', 'Consulta médica y exámenes en la misma visita', `<p>Coordinación con ${A(RX, 'radiografía a domicilio')} o ${A(ECO, 'ecografía a domicilio')} en la misma visita: ${P('POR CONFIRMAR: coordinación de consulta y exámenes en la misma visita')}.</p>`],
        ['preparacion', 'Qué tener a mano para la consulta', `<ul><li>Antecedentes médicos del paciente.</li><li>Indicaciones médicas del paciente.</li></ul>`],
        ['emergencias', 'Aviso sobre emergencias', `<div class="dom-aviso"><p><strong>Este es un servicio de atención programada.</strong> Ante una emergencia, acuda a un servicio de urgencia o llame al SAMU al <a href="tel:131">131</a>.</p><p>${P('revisión de Patricio: aviso de emergencias')}</p></div>`],
      ],
      faqs: [
        ['¿Cuánto cuesta la consulta médica a domicilio?', `${P('Valor confirmado.')} Consulte ${A('#precios', 'los valores de esta página')}.`],
        ['¿Atienden el mismo día?', P('Respuesta según disponibilidad confirmada.')],
        ['¿El médico puede emitir una orden para exámenes?', P('Respuesta confirmada por el médico responsable.')],
        ['¿Puedo solicitar la consulta y un examen en la misma visita?', P('Respuesta confirmada.')],
        ['¿Es un servicio de urgencia?', `No. ${P('Ajustar si Patricio define otro alcance.')}`],
      ],
    },
  ];

  return defs.map((d) => {
    const url = SITE + d.path;
    const wa = 'https://wa.me/56999187629?text=' + encodeURIComponent(d.msg);
    const waEsc = wa.replace(/&/g, '&amp;');
    const acciones = (final = false) => `<div class="dom-actions">
<a class="dom-btn dom-btn-wa" href="${waEsc}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
<a class="dom-btn ${final ? 'dom-btn-outline' : 'dom-btn-light'}" href="tel:+56930168791">Llamar al +56 9 3016 8791</a>
<div class="dom-reserva-btn"><a class="dom-btn dom-btn-provisional" href="#reserva-en-linea">Reservar en línea</a><small>Provisional · Próximamente</small></div>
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
<div class="dom-borrador" role="note"><div class="container mx-auto px-4 md:px-8"><strong>Vista previa – no publicar:</strong> esta página contiene información por confirmar.</div></div>
${secciones}
    <section id="preguntas-frecuentes" class="dom-section dom-white">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Preguntas frecuentes</h2>
        <div class="dom-faqs">${d.faqs.map(([q, a]) => `<article><h3>${q}</h3><p>${a}</p></article>`).join('\n')}</div>
      </div>
    </section>
    <section id="reserva-en-linea" class="dom-section dom-gray">
      <div class="container mx-auto px-4 md:px-8 dom-inner">
        <h2>Reserva en línea</h2>
        <div class="dom-aviso"><p><strong>Provisional – Próximamente.</strong> La reserva en línea de atención a domicilio aún no está disponible. Este enlace se reemplazará cuando se habilite la reserva con pago.</p>
        <p>Mientras tanto, puede solicitar su atención mediante WhatsApp o por teléfono.</p></div>
      </div>
    </section>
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
        <p>Indíquenos qué servicio necesita y en qué comuna se encuentra el paciente.</p>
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
        areaServed: comunas.map((name) => ({ '@type': 'City', name })),
        ...(d.path === HUB ? { hasOfferCatalog: catalogoDomicilio(SITE) } : {}),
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
