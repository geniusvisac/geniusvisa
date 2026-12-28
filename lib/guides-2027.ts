import type { Guide, GuideMeta } from '@/lib/guides'

// Guías publicadas el 28 de diciembre de 2026.
const ALL_VISAS = [
  { label: 'Visa de turista B1/B2', href: '/visas/b1-b2' },
  { label: 'Visa F1 de estudiante', href: '/visas/f1' },
  { label: 'Visa H-1B de trabajo', href: '/visas/h1b' },
  { label: 'Visas familiares', href: '/visas/familiares' },
]

export const guides2027List: GuideMeta[] = [
  {
    slug: 'cita-visa-americana-honduras-pago-y-agenda',
    cardTitle: 'Cita para la visa: cómo pagar, agendar y buscar fecha',
    summary: 'El sistema oficial, las formas de pago, cómo reprogramar y qué hacer si la fecha está muy lejos.',
  },
  {
    slug: 'estafas-visa-de-trabajo-honduras',
    cardTitle: 'Estafas con visas de trabajo: cómo reconocerlas',
    summary: 'Señales de alerta, cómo funciona de verdad la visa H-2 y dónde denunciar.',
  },
  {
    slug: 'redes-sociales-visa-americana',
    cardTitle: 'Redes sociales y visa americana: qué revisan',
    summary: 'Qué pide el DS-160, quién debe poner sus perfiles en público y cómo revisar los tuyos.',
  },
  {
    slug: '221g-visa-americana-que-hacer',
    cardTitle: '221(g): tu visa quedó pendiente, qué hacer',
    summary: 'Qué significa, el plazo de un año, cómo consultar el estado y qué no hacer.',
  },
  {
    slug: 'visa-americana-para-ninos-honduras',
    cardTitle: 'Visa americana para niños: requisitos y entrevista',
    summary: 'DS-160, tarifa, entrevista de menores y el permiso de salida de Honduras.',
  },
]

export const guides2027: Record<string, Guide> = {
  'cita-visa-americana-honduras-pago-y-agenda': {
    slug: 'cita-visa-americana-honduras-pago-y-agenda',
    metaTitle: 'Cita para la visa americana en Honduras: pago y agenda',
    title: 'Cita para la visa americana en Honduras: cómo pagar, agendar y buscar fecha',
    eyebrow: 'Guía paso a paso',
    description: 'Cómo pagar la tarifa y agendar tu cita de visa americana en Honduras, reprogramarla, pedir un adelanto y evitar errores que te cuestan el pago.',
    intro: 'Muchos problemas con la visa empiezan antes de la entrevista: un número de DS-160 mal escrito, un pago repetido o alguien que ofrece vender una cita. Esta guía se enfoca solo en esa parte: el pago y la agenda.',
    readMinutes: 6,
    quick: [
      'La cita se gestiona en el sistema oficial ais.usvisa-info.com, después de llenar el DS-160.',
      'La tarifa para visas de turista y estudiante es de 185 dólares; para visas de trabajo H es de 205 dólares. No se devuelve.',
      'Puedes pagar en efectivo, con la hoja de instrucciones del sistema, o con tarjeta de crédito. El pago en efectivo puede tardar hasta 2 días hábiles en registrarse.',
      'El pago vale 365 días para agendar.',
      'Nadie puede venderte una fecha más rápida ni garantizarte la visa.',
    ],
    sections: [
      {
        h2: 'El orden correcto',
        lead: 'Seguir este orden evita pagos perdidos y citas que no se pueden usar.',
        steps: [
          {
            title: 'Completa el DS-160',
            desc: 'Es el formulario oficial en línea y llenarlo no tiene costo. Guarda la hoja de confirmación con su código de barras.',
          },
          {
            title: 'Crea tu cuenta en el sistema de citas',
            desc: 'En ais.usvisa-info.com agregas a cada solicitante, su número de confirmación del DS-160 y la agencia de DHL donde recogerás el pasaporte.',
          },
          {
            title: 'Paga la tarifa',
            desc: 'El sistema te muestra las opciones: efectivo, con su hoja de instrucciones, o tarjeta de crédito.',
          },
          {
            title: 'Agenda la cita',
            desc: 'Elige la fecha y guarda la hoja de confirmación de la cita.',
          },
          {
            title: 'Revisa antes de ir',
            desc: 'Entra uno o dos días antes para confirmar que tu cita sigue en pie.',
          },
        ],
      },
      {
        h2: 'Cuánto se paga y cuánto dura el pago',
        table: {
          caption: 'Tarifas publicadas por el sistema de citas para Honduras. Confirma el valor vigente antes de pagar.',
          head: [
            'Tipo de visa',
            'Tarifa',
          ],
          rows: [
            [
              'Turista y negocios (B), estudiante (F, M), intercambio (J)',
              '185 USD',
            ],
            [
              'Trabajo temporal (H), y categorías L, O, P, Q y R',
              '205 USD',
            ],
            [
              'Prometido(a) o cónyuge de ciudadano (K)',
              '265 USD',
            ],
          ],
        },
        paragraphs: [
          'El pago no se reembolsa ni se transfiere a otra persona, y sirve para una sola solicitud. Si te niegan la visa y vuelves a aplicar, pagas de nuevo.',
          'Algunas visas tienen cargos aparte, como la tarifa SEVIS para estudiantes e intercambio.',
        ],
        note: 'Si el sistema da error o se corta al pagar en línea, no vuelvas a pagar. Escribe primero a Honduras.Visas@gdit-gss.com para confirmar el estado.',
      },
      {
        h2: 'Si la fecha está muy lejos',
        lead: 'Los tiempos de espera cambian cada semana según la demanda.',
        bullets: [
          'Agenda la primera fecha disponible y después revisa si aparece una antes, con la opción de reprogramar.',
          'Las reprogramaciones son limitadas, así que no muevas la cita sin necesidad.',
          'Si tienes una urgencia real, como una emergencia médica o un funeral, primero agenda una cita normal y luego pide el adelanto desde tu cuenta, con pruebas. El consulado decide si lo aprueba.',
          'El sistema también menciona un adelanto pagado de 750 dólares para visas de visitante, disponible solo en algunos países y cuando hay cupo. Si no te aparece la opción, no está disponible para ti.',
          'No uses programas automáticos ni recargues la página sin parar: el sitio lo prohíbe y puede desactivar tu cuenta.',
        ],
      },
      {
        h2: 'Errores que pueden costarte la cita',
        cards: [
          {
            title: 'DS-160 que no coincide',
            desc: 'El número de tu cita debe ser el mismo de tu formulario. Si está mal, corrígelo al menos 3 días hábiles antes; el sistema permite cambiarlo una sola vez.',
          },
          {
            title: 'Faltar a la entrevista',
            desc: 'Debes esperar 24 horas para pedir la reprogramación desde tu cuenta, y podrías tener que pagar de nuevo.',
          },
          {
            title: 'Dejar vencer el pago',
            desc: 'Pasados 365 días pierdes la tarifa si no agendaste.',
          },
          {
            title: 'Pagar a quien promete una cita',
            desc: 'El sistema oficial aclara que nadie recibe preferencia. Quien promete acceso más rápido está engañando.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: '¿Puedo agendar la cita sin haber llenado el DS-160?',
        a: 'No. Necesitas el número de confirmación del DS-160 para registrarte y agendar.',
      },
      {
        q: '¿Me devuelven el dinero si ya no quiero viajar?',
        a: 'No. La tarifa de solicitud no es reembolsable.',
      },
      {
        q: '¿Puedo agendar a toda mi familia junta?',
        a: 'Sí, el sistema permite agregar a los miembros del grupo. Cada persona necesita su propio DS-160 y su propia tarifa.',
      },
      {
        q: '¿Cuánto tardan en entregarme el pasaporte?',
        a: 'Si se aprueba, se entrega por DHL en la agencia que elegiste. El plazo varía, por eso conviene no comprar boletos hasta tener la visa en la mano.',
      },
    ],
    sources: [
      {
        label: 'Sistema de citas en Honduras — Cómo solicitar',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/niv',
      },
      {
        label: 'Sistema de citas en Honduras — Tarifas y formas de pago',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/fee',
      },
      {
        label: 'Sistema de citas en Honduras — Preguntas frecuentes',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/faqs',
      },
      {
        label: 'Embajada de EE. UU. en Honduras — Visas de no inmigrante',
        url: 'https://hn.usembassy.gov/nonimmigrant-visas/',
      },
      {
        label: 'Departamento de Estado — Tiempos de espera para citas',
        url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/wait-times.html',
      },
    ],
    related: [
      'como-sacar-visa-americana-honduras',
      'costo-tiempo-visa-americana-honduras',
      'como-llenar-ds-160-sin-errores',
      'preguntas-entrevista-visa-americana',
      'visa-americana-para-ninos-honduras',
    ],
    ctaTitle: 'Llega a tu cita con el caso revisado',
    ctaText: 'La evaluación es gratis y te muestra qué conviene tener claro antes de pagar la tarifa.',
    help: {
      title: 'Que no pierdas tu pago por un detalle',
      intro: 'La tarifa no se devuelve. Revisar tu información antes de pagar es la forma más sencilla de evitar errores.',
      points: [
        'Revisamos contigo los datos de tu DS-160.',
        'Te acompañamos en el registro y la programación en el sistema oficial.',
        'Preparamos tu entrevista con preguntas según tu caso.',
      ],
    },
    visaLinks: ALL_VISAS,
  },
  'estafas-visa-de-trabajo-honduras': {
    slug: 'estafas-visa-de-trabajo-honduras',
    metaTitle: 'Estafas de visa de trabajo en Honduras: cómo evitarlas',
    title: 'Estafas con visas de trabajo para Estados Unidos: cómo reconocerlas en Honduras',
    eyebrow: 'Prevención de fraude',
    description: 'Señales de una oferta falsa de trabajo en Estados Unidos, cómo funcionan las visas H-2A y H-2B, qué se paga y dónde denunciar desde Honduras.',
    intro: 'Las ofertas falsas de empleo circulan por redes sociales y grupos de WhatsApp. Prometen visa segura a cambio de un pago adelantado. Saber cómo funciona el proceso real es la mejor protección.',
    readMinutes: 6,
    quick: [
      'Nadie puede garantizar una visa ni una fecha de cita, aunque cobre por ello.',
      'No debes pagar honorarios a un reclutador por conseguirte el trabajo.',
      'Para una visa H-2, primero un empleador en Estados Unidos debe tener una petición aprobada.',
      'El formulario DS-160 es gratuito. La tarifa oficial de la visa se paga en el sistema de citas.',
      'Las sospechas se reportan a la Unidad de Prevención de Fraude: fpuhonduras@state.gov.',
    ],
    sections: [
      {
        h2: 'Señales de alerta',
        lead: 'La Embajada en Honduras advierte sobre estas señales:',
        cards: [
          {
            title: 'Promete la visa',
            desc: 'Pide pagos extra para “asegurar” la visa o una entrevista con un funcionario específico.',
          },
          {
            title: 'Cobra por el empleo',
            desc: 'Pide dinero por recomendarte o apartarte la plaza.',
          },
          {
            title: 'No explica los costos',
            desc: 'No puede decir con claridad qué se paga, a quién y por qué.',
          },
          {
            title: 'No da detalles del trabajo',
            desc: 'Falta el nombre de la empresa, la ciudad, las tareas, el salario o la duración del contrato.',
          },
          {
            title: 'Cambia las fechas',
            desc: 'Mueve una y otra vez la cita en la Embajada o el día del viaje.',
          },
          {
            title: 'Te pide mentir',
            desc: 'Te aconseja declarar algo falso. Hacerlo puede dejarte inelegible de forma permanente.',
          },
        ],
      },
      {
        h2: 'Cómo funciona de verdad una visa H-2',
        lead: 'H-2A es para trabajo agrícola temporal y H-2B para trabajo temporal no agrícola. No se empieza por tu cuenta.',
        steps: [
          {
            title: 'El empleador tramita el permiso',
            desc: 'En Estados Unidos obtiene una certificación del Departamento de Trabajo.',
          },
          {
            title: 'El empleador presenta la petición',
            desc: 'USCIS la revisa. Si la aprueba, emite el aviso I-797.',
          },
          {
            title: 'Tú solicitas la visa',
            desc: 'Con la petición aprobada llenas el DS-160 y sigues el sistema de citas o de entrega de documentos.',
          },
          {
            title: 'El consulado decide',
            desc: 'Una petición aprobada no garantiza la visa.',
          },
        ],
      },
      {
        h2: 'Antes de entregar dinero o documentos',
        bullets: [
          'Pide la oferta por escrito, en un idioma que entiendas, con salario, horas, duración, beneficios y descuentos.',
          'Pide el nombre legal de la empresa y el aviso de aprobación de la petición, y compruébalos.',
          'Desconfía de entrevistas y contratos que solo existen por chat.',
          'No entregues tu pasaporte a alguien que no puedas identificar.',
          'Guarda capturas, recibos y números de teléfono.',
        ],
      },
      {
        h2: 'Si crees que te están estafando',
        paragraphs: [
          'No pagues más. Reúne las pruebas y escribe a la Unidad de Prevención de Fraude de la Embajada en fpuhonduras@state.gov; atienden en español y la comunicación es confidencial.',
          'También puedes denunciar ante las autoridades hondureñas, como la Dirección General de Protección al Consumidor o el Ministerio Público.',
          'Denunciar ayuda a que otras personas no caigan.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿La visa de trabajo es gratis?',
        a: 'El DS-160 no tiene costo, pero sí existe una tarifa oficial de solicitud (205 dólares para las visas H), que se paga en el sistema de citas. Lo que no se debe pagar es un cobro de un reclutador por el empleo.',
      },
      {
        q: '¿Puedo solicitar una visa H-2B sin empleador?',
        a: 'No. Se necesita un empleador con una petición aprobada.',
      },
      {
        q: '¿Me pueden garantizar que me aprueben?',
        a: 'No. La decisión es siempre del oficial consular.',
      },
      {
        q: 'Entregué dinero a un reclutador falso, ¿pierdo la posibilidad de pedir visa?',
        a: 'Depende de lo ocurrido y de lo que se haya presentado. Si se entregaron datos o documentos falsos en tu nombre, conviene que un asesor revise el caso antes de aplicar.',
      },
    ],
    sources: [
      {
        label: 'Embajada de EE. UU. en Honduras — Visas H-2A y H-2B y prevención de fraude',
        url: 'https://hn.usembassy.gov/es/visas-h-2a-y-h-2b-trabajadores-temporales/',
      },
      {
        label: 'Sistema de citas en Honduras — Tarifas y formas de pago',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/fee',
      },
      {
        label: 'Sistema de citas en Honduras — Preguntas frecuentes',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/faqs',
      },
      {
        label: 'Departamento de Estado de EE. UU. — Visas',
        url: 'https://travel.state.gov/content/travel/en/us-visas.html',
      },
    ],
    related: [
      'como-elegir-asesor-de-visas',
      'cita-visa-americana-honduras-pago-y-agenda',
      'visa-h1b-quien-puede-aplicar',
      'me-negaron-la-visa-americana',
    ],
    ctaTitle: '¿Te ofrecieron trabajo y tienes dudas?',
    ctaText: 'Cuéntanos tu caso antes de pagar. La evaluación es gratis.',
    help: {
      title: 'Una segunda mirada antes de pagar',
      intro: 'Revisar una oferta a tiempo puede ahorrarte dinero y problemas futuros con tu visa.',
      points: [
        'Revisamos contigo las señales de alerta de la oferta.',
        'Te explicamos qué pasos y pagos son oficiales.',
        'Si tu caso es complejo, un asesor lo revisa contigo.',
      ],
    },
    visaLinks: ALL_VISAS,
  },
  'redes-sociales-visa-americana': {
    slug: 'redes-sociales-visa-americana',
    metaTitle: 'Redes sociales y visa americana: qué revisan en 2027',
    title: 'Redes sociales y visa americana: qué revisan y qué debes hacer',
    eyebrow: 'Guía actualizada',
    description: 'Qué pide el DS-160 sobre redes sociales, qué visas exigen perfiles públicos y cómo revisar tu información antes de tu cita en la Embajada.',
    intro: 'Tu solicitud de visa no termina en los papeles. El formulario pide tus usuarios de redes sociales y, en varias categorías, se revisa tu presencia en línea. Aquí está lo que dice la norma, sin rumores.',
    readMinutes: 5,
    quick: [
      'El DS-160 pide los usuarios de redes sociales que has usado en los últimos cinco años.',
      'En varias categorías, como estudiantes (F, M), intercambio (J) y H-1B, se pide poner los perfiles en público.',
      'La visa de turista B1/B2 no aparece en esa lista de perfiles públicos.',
      'Nunca te piden tu contraseña.',
      'No omitas cuentas ni declares información falsa.',
    ],
    sections: [
      {
        h2: 'Qué visas deben tener los perfiles en público',
        table: {
          caption: 'Según el anuncio del Departamento de Estado del 18 de septiembre de 2026. Las reglas pueden cambiar.',
          head: [
            'Grupo',
            'Categorías',
          ],
          rows: [
            [
              'Estudio e intercambio',
              'F-1, F-2, M-1, M-2, J-1, J-2',
            ],
            [
              'Trabajo y religiosas',
              'H-1B, H-3, H-4 (dependientes de H-1B y H-3), Q, R-1, R-2',
            ],
            [
              'Prometidos y cónyuges',
              'K-1, K-2, K-3',
            ],
            [
              'Otras',
              'A-3, C-3 (empleados domésticos), G-5, I, S, T, TN, TD, U',
            ],
          ],
        },
        note: 'Que tu categoría no esté en la lista no significa que la información en línea no importe: los oficiales pueden usar toda la información disponible al evaluar una solicitud.',
      },
      {
        h2: 'Cómo revisar tus perfiles antes de aplicar',
        steps: [
          {
            title: 'Haz la lista de tus cuentas',
            desc: 'Incluye las que usaste en los últimos cinco años, aunque ya no las uses.',
          },
          {
            title: 'Compara con tu DS-160',
            desc: 'Trabajo, estudios, ciudad y fechas deben coincidir con lo que declaras.',
          },
          {
            title: 'Revisa lo que puede malinterpretarse',
            desc: 'Por ejemplo, bromas sobre quedarse a vivir o trabajar sin permiso.',
          },
          {
            title: 'Ajusta la privacidad si tu categoría lo pide',
            desc: 'Déjalos en público antes de la entrevista.',
          },
        ],
      },
      {
        h2: 'Lo que no conviene hacer',
        bullets: [
          'Cerrar o borrar cuentas de golpe justo antes de la cita y luego no declararlas.',
          'Abrir un perfil nuevo para mostrar una vida que no es la tuya.',
          'Publicar ofertas de trabajo en Estados Unidos si vas a viajar como turista.',
          'Dejar usuarios fuera del formulario.',
        ],
        paragraphs: [
          'La mejor preparación es la coherencia: que lo que cuentas en tu solicitud, en la entrevista y en línea sea verdad y coincida.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Tengo que dar mi contraseña?',
        a: 'No. Se piden los nombres de usuario, no las contraseñas.',
      },
      {
        q: 'Soy turista, ¿debo poner mis redes en público?',
        a: 'La visa B1/B2 no aparece en la lista de categorías con esa instrucción. Sigue las indicaciones que te dé el sistema de citas o el consulado.',
      },
      {
        q: '¿Qué pasa si no tengo redes sociales?',
        a: 'Respondes el formulario con la verdad. No necesitas crear una cuenta.',
      },
      {
        q: '¿Puede una publicación causar una negativa?',
        a: 'La información en línea puede formar parte de la evaluación, sobre todo si contradice tu solicitud. El oficial valora el conjunto del caso.',
      },
    ],
    sources: [
      {
        label: 'Departamento de Estado — Revisión ampliada de presencia en línea (18 sep. 2026)',
        url: 'https://travel.state.gov/content/travel/en/News/visas-news/announcement-of-expanded-screening-and-vetting-for-visa-applicants.html',
      },
      {
        label: 'Sistema de citas en Honduras — Preguntas frecuentes',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/faqs',
      },
      {
        label: 'Departamento de Estado — Preguntas frecuentes del DS-160',
        url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html',
      },
      {
        label: 'Departamento de Estado de EE. UU. — Visas',
        url: 'https://travel.state.gov/content/travel/en/us-visas.html',
      },
    ],
    related: [
      'como-llenar-ds-160-sin-errores',
      'preguntas-entrevista-visa-americana',
      'visa-f1-estudiante-paso-a-paso',
      'riesgo-de-rechazo-visa-perfil',
      '221g-visa-americana-que-hacer',
    ],
    ctaTitle: 'Revisa la coherencia de tu caso',
    ctaText: 'La evaluación gratuita te muestra qué puntos conviene aclarar antes de tu cita.',
    help: {
      title: 'Que tu solicitud cuente una sola historia',
      intro: 'Las contradicciones pequeñas generan dudas. Es mejor encontrarlas antes que el oficial.',
      points: [
        'Revisamos contigo tu DS-160 y tu situación real.',
        'Te ayudamos a preparar explicaciones claras y honestas.',
        'Si hay algo delicado en tu historial, un asesor lo revisa contigo.',
      ],
    },
    visaLinks: ALL_VISAS,
  },
  '221g-visa-americana-que-hacer': {
    slug: '221g-visa-americana-que-hacer',
    metaTitle: '221(g) visa americana: qué significa y qué hacer',
    title: '221(g): mi visa americana quedó pendiente, ¿qué hago?',
    eyebrow: 'Después de la entrevista',
    description: 'Qué significa la sección 221(g), cómo entregar documentos, el plazo de un año, cómo consultar el estado en CEAC y qué evitar mientras esperas.',
    intro: 'Saliste de la entrevista sin visa, pero tampoco con una negativa definitiva. El 221(g) deja el caso detenido hasta que se complete algo. Lo importante es saber qué te pidieron.',
    readMinutes: 5,
    quick: [
      'El 221(g) es una negativa temporal por falta de información o por revisión adicional.',
      'La carta que recibes indica si debes entregar documentos o solo esperar.',
      'Si te piden documentos, tienes un año desde la negativa para presentarlos sin pagar de nuevo.',
      'Puedes consultar el estado en la página CEAC con el número de tu solicitud.',
      'No compres boletos hasta tener la visa en tu pasaporte.',
    ],
    sections: [
      {
        h2: 'Dos situaciones distintas',
        cards: [
          {
            title: 'Faltan documentos o datos',
            desc: 'La carta detalla qué debes enviar. Cuando lo entregas, el oficial retoma tu caso.',
          },
          {
            title: 'Trámite administrativo',
            desc: 'El consulado necesita hacer verificaciones. No siempre tienes que hacer algo y la duración cambia según el caso.',
          },
        ],
      },
      {
        h2: 'Qué hacer, en orden',
        steps: [
          {
            title: 'Lee la carta completa',
            desc: 'Anota qué te piden y cómo entregarlo. Sigue esas instrucciones y no otras.',
          },
          {
            title: 'Reúne exactamente lo solicitado',
            desc: 'Documentos reales, legibles y coherentes con tu DS-160.',
          },
          {
            title: 'Entrégalo por el canal indicado',
            desc: 'Si la carta lo indica, el sistema de citas te permite imprimir la autorización para enviar documentos por mensajería.',
          },
          {
            title: 'Guarda los comprobantes',
            desc: 'Fecha de entrega, número de envío y copia de todo.',
          },
          {
            title: 'Consulta el estado',
            desc: 'En CEAC elige visa de no inmigrante, Tegucigalpa, e ingresa el número del código de barras.',
          },
        ],
      },
      {
        h2: 'Qué no hacer',
        bullets: [
          'Enviar documentos que no te pidieron, en grandes cantidades.',
          'Presentar documentos alterados. Las consecuencias pueden ser permanentes.',
          'Llenar una solicitud nueva sin entender en qué estado está la anterior.',
          'Pagar a alguien que promete “destrabar” el caso: nadie puede hacerlo.',
        ],
        paragraphs: [
          'Aunque puede tener final favorable, el 221(g) no garantiza la aprobación: después de la revisión el oficial puede aprobar o negar.',
        ],
        note: 'La Embajada recomienda solicitar la visa al menos tres meses antes de la fecha en que piensas viajar.',
      },
    ],
    faqs: [
      {
        q: '¿221(g) es lo mismo que 214(b)?',
        a: 'No. La 214(b) es una negativa porque no se demostró calificar, y para intentar de nuevo se presenta una solicitud nueva y se paga otra vez. La 221(g) deja el caso pendiente.',
      },
      {
        q: '¿Cuánto tarda el trámite administrativo?',
        a: 'No hay un plazo fijo. Depende de cada caso.',
      },
      {
        q: '¿Tengo que pagar la tarifa otra vez?',
        a: 'No, si respondes dentro del plazo de un año. Si se vence, debes volver a solicitar y pagar.',
      },
      {
        q: 'Me devolvieron el pasaporte, ¿ya me negaron?',
        a: 'No necesariamente. Revisa la carta y el estado en CEAC.',
      },
    ],
    sources: [
      {
        label: 'Departamento de Estado de EE. UU. — Visa Denials',
        url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html',
      },
      {
        label: 'Departamento de Estado — Administrative Processing Information',
        url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/administrative-processing-information.html',
      },
      {
        label: 'Embajada de EE. UU. en Honduras — Visas de no inmigrante',
        url: 'https://hn.usembassy.gov/nonimmigrant-visas/',
      },
      {
        label: 'Sistema de citas en Honduras — Cómo solicitar',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/niv',
      },
      {
        label: 'Consulta del estado de tu visa (CEAC)',
        url: 'https://ceac.state.gov/CEACStatTracker/Status.aspx',
      },
    ],
    related: [
      'me-negaron-la-visa-americana',
      'documentos-visa-turista-b1-b2',
      'redes-sociales-visa-americana',
      'como-elegir-asesor-de-visas',
    ],
    ctaTitle: '¿Te dieron una carta 221(g)?',
    ctaText: 'Un asesor puede ayudarte a entender qué te piden y a ordenar tu respuesta.',
    help: {
      title: 'Responde bien a la primera',
      intro: 'Una entrega incompleta o confusa puede alargar la espera.',
      points: [
        'Leemos la carta contigo y aclaramos qué piden.',
        'Te ayudamos a ordenar los documentos reales de tu caso.',
        'Los casos complejos los revisa directamente un asesor.',
      ],
    },
    visaLinks: ALL_VISAS,
  },
  'visa-americana-para-ninos-honduras': {
    slug: 'visa-americana-para-ninos-honduras',
    metaTitle: 'Visa americana para niños en Honduras: requisitos 2027',
    title: 'Visa americana para niños en Honduras: requisitos y entrevista',
    eyebrow: 'Guía para padres',
    description: 'Cómo pedir la visa americana para un menor en Honduras: DS-160, tarifa, documentos, entrevista para menores de 14 años y permiso de salida.',
    intro: 'Los niños no viajan en la visa de sus padres: cada uno necesita la suya, aunque sea un bebé. Y las reglas de entrevista cambiaron, así que conviene revisar antes de agendar.',
    readMinutes: 5,
    quick: [
      'Cada menor necesita su pasaporte, su DS-160, su tarifa y su visa.',
      'La tarifa de la visa de turista es de 185 dólares, también para niños.',
      'Si tiene menos de 16 años, su padre, madre o tutor puede completar y firmar el DS-160 por él.',
      'Desde octubre de 2025, los menores de 14 años por lo general también necesitan entrevista en persona.',
      'La visa no reemplaza el permiso de salida de Honduras cuando el menor no viaja con ambos padres.',
    ],
    sections: [
      {
        h2: 'Documentos para la cita',
        lead: 'Lleva originales ordenados. El consulado puede pedir más según el caso.',
        cards: [
          {
            title: 'Pasaporte del menor',
            desc: 'Con al menos 6 meses de vigencia.',
          },
          {
            title: 'Confirmación del DS-160',
            desc: 'La hoja con el código de barras, a nombre del menor.',
          },
          {
            title: 'Foto',
            desc: 'Reciente, con fondo blanco y según las especificaciones oficiales.',
          },
          {
            title: 'Confirmación de la cita y pago',
            desc: 'Los comprobantes del sistema de citas.',
          },
          {
            title: 'Partida de nacimiento',
            desc: 'Para mostrar el vínculo con sus padres.',
          },
          {
            title: 'Datos de los padres',
            desc: 'Pasaportes y visas, si las tienen.',
          },
        ],
      },
      {
        h2: 'Paso a paso',
        steps: [
          {
            title: 'Llena un DS-160 por cada hijo',
            desc: 'Con sus datos, no con los tuyos. Debe coincidir con la información de los padres.',
          },
          {
            title: 'Agrégalo en el sistema de citas',
            desc: 'Puedes registrar a la familia como grupo.',
          },
          {
            title: 'Paga y agenda',
            desc: 'Una tarifa por cada solicitante.',
          },
          {
            title: 'Acompáñalo a la entrevista',
            desc: 'Los padres o tutores legales pueden entrar con los menores.',
          },
        ],
      },
      {
        h2: 'Renovación y permiso de salida',
        paragraphs: [
          'La renovación sin entrevista exige, entre otros requisitos, que la visa anterior se haya emitido cuando la persona tenía al menos 18 años. Por eso, en general, un menor que renueva debe presentarse.',
          'Migración de Honduras pide pasaporte, partida de nacimiento y, si el menor no viaja con ambos padres, una autorización de salida autenticada o apostillada. Confírmalo con Migración antes de comprar boletos.',
        ],
      },
      {
        h2: 'Qué suele revisar el oficial',
        bullets: [
          'Quién viaja con el menor y quién paga el viaje.',
          'La situación de los padres: trabajo, ingresos y lazos con Honduras.',
          'El motivo y la duración del viaje.',
          'Que la información de toda la familia sea coherente.',
        ],
        note: 'Que los padres ya tengan visa no garantiza la del menor. Cada solicitud se evalúa por separado.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo incluir a mi hijo en mi visa?',
        a: 'No. Cada persona necesita su propia visa.',
      },
      {
        q: '¿Un bebé tiene que ir a la entrevista?',
        a: 'Por lo general sí, porque los menores de 14 años ya requieren entrevista en persona.',
      },
      {
        q: '¿Debemos ir los dos padres?',
        a: 'Revisa las instrucciones de tu cita. Si solo asiste uno, es prudente llevar documentos que muestren el consentimiento del otro.',
      },
      {
        q: '¿Qué pasa si el padre o la madre vive en Estados Unidos?',
        a: 'Debe declararse con la verdad. Es una situación que conviene revisar con un asesor antes de aplicar.',
      },
    ],
    sources: [
      {
        label: 'Departamento de Estado — Interview Waiver Update (18 sep. 2025)',
        url: 'https://travel.state.gov/content/travel/en/News/visas-news/interview-waiver-update-sept-18-2025.html',
      },
      {
        label: 'Departamento de Estado — Preguntas frecuentes del DS-160',
        url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html',
      },
      {
        label: 'Sistema de citas en Honduras — Preguntas frecuentes',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/faqs',
      },
      {
        label: 'Sistema de citas en Honduras — Tarifas y formas de pago',
        url: 'https://ais.usvisa-info.com/en-hn/niv/information/fee',
      },
      {
        label: 'El Heraldo — Requisitos de Migración Honduras para la salida de menores',
        url: 'https://www.elheraldo.hn/honduras/migracion-habilitara-centro-control-menores-aeropuerto-internacional-toncontin-KC30329517',
      },
    ],
    related: [
      'cita-visa-americana-honduras-pago-y-agenda',
      'documentos-visa-turista-b1-b2',
      'como-llenar-ds-160-sin-errores',
      'renovar-visa-americana-sin-entrevista',
      'visa-familiares-como-pedirla',
    ],
    ctaTitle: 'Planifica la visa de toda la familia',
    ctaText: 'La evaluación gratuita te ayuda a ver qué revisar antes de pagar las tarifas.',
    help: {
      title: 'Un solo plan para toda la familia',
      intro: 'Cuando son varias solicitudes, un error se repite y se paga varias veces.',
      points: [
        'Revisamos que los formularios de la familia sean coherentes.',
        'Te orientamos sobre los documentos de cada hijo.',
        'Si hay custodia compartida u otra situación especial, un asesor la revisa.',
      ],
    },
    visaLinks: ALL_VISAS,
  },
}
