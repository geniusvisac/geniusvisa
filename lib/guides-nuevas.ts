import type { Guide } from '@/lib/guides'

// Fuentes oficiales usadas por las guías de esta tanda.
const SRC_VISAS = { label: 'Departamento de Estado de EE. UU. — Visas', url: 'https://travel.state.gov/content/travel/en/us-visas.html' }
const SRC_DENIALS = { label: 'Departamento de Estado de EE. UU. — Visa Denials', url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html' }
const SRC_VISITOR = { label: 'Departamento de Estado de EE. UU. — Visitor Visa', url: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' }
const SRC_CFR = { label: 'Reglamento federal 22 CFR 41.31 — Visitantes temporales', url: 'https://www.ecfr.gov/current/title-22/chapter-I/subchapter-E/part-41/subpart-D/section-41.31' }
const SRC_WAIVER = { label: 'Departamento de Estado — Interview Waiver Update (18 sep. 2025)', url: 'https://travel.state.gov/content/travel/en/News/visas-news/interview-waiver-update-sept-18-2025.html' }
const SRC_WAIVER_2023 = { label: 'Departamento de Estado — Actualización de exenciones de entrevista (dic. 2023, reemplazada)', url: 'https://travel.state.gov/content/travel/en/News/visas-news/important-update-on-waivers-of-the-interview-requirement-for-certaing-nonimmigrant-visa-applicants.html' }

const ALL_VISAS = [
  { label: 'Visa de turista B1/B2', href: '/visas/b1-b2' },
  { label: 'Visa F1 de estudiante', href: '/visas/f1' },
  { label: 'Visa H-1B de trabajo', href: '/visas/h1b' },
  { label: 'Visas familiares', href: '/visas/familiares' },
]

export const newGuides: Record<string, Guide> = {
  // ───────────────────────────────────────────── 13
  'que-es-arraigo-visa-americana-honduras': {
    slug: 'que-es-arraigo-visa-americana-honduras',
    metaTitle: 'Arraigo para la visa americana en Honduras: qué es y cómo probarlo | Genius Visa',
    title: '¿Qué es el arraigo para la visa americana y cómo lo pruebo?',
    eyebrow: 'Guía para hondureños',
    description: 'Qué es el arraigo en la visa de turista, qué lazos con Honduras mira el oficial consular, con qué documentos se comprueban y qué errores evitar. Incluye una lista descargable. Diciembre de 2026.',
    intro: 'En la entrevista de la visa de turista, el oficial no solo pregunta a qué vas. También necesita quedar convencido de que tu viaje es temporal y de que tienes motivos reales para volver a Honduras. A eso se le llama arraigo. Aquí te explicamos qué significa, qué lazos cuentan, cómo comprobarlos y qué no hacer.',
    readMinutes: 8,
    quick: [
      'El arraigo son los lazos que te atan a Honduras: trabajo o negocio, familia, estudios, vivienda y bienes, y una vida que continúa mientras viajas.',
      'La ley parte de que quien pide visa de turista podría querer quedarse, y eres tú quien debe demostrar lo contrario con tu situación real.',
      'No existe una lista oficial obligatoria ni un puntaje: el oficial evalúa el conjunto de tu caso.',
      'No necesitas ser rico ni tener propiedades. Necesitas lazos reales que puedas explicar y comprobar.',
      'Una carta de invitación o la garantía de un familiar en EE. UU. no sustituye tu arraigo.',
    ],
    sections: [
      {
        h2: 'Qué significa “arraigo” en la visa de turista',
        paragraphs: [
          'Las visas de turista y de negocios (B-1/B-2) son visas temporales. Por eso la ley exige que quien las solicita demuestre que su estancia será corta y que mantiene una residencia en su país a la que piensa regresar. Cuando el oficial no queda convencido, la negativa suele darse bajo la sección 214(b) de la ley de inmigración.',
          'Según el Departamento de Estado, quien solicita una visa de visitante debe calificar por sus lazos en su propio país, y no por las garantías de familiares o amigos en EE. UU. También indica que la evidencia de tu empleo o de tus lazos familiares puede bastar para mostrar el propósito de tu viaje y tu intención de regresar.',
          'Dicho de forma sencilla: el arraigo es la respuesta honesta a la pregunta “¿por qué vas a volver?”.',
        ],
      },
      {
        h2: 'Los lazos que suele considerar el oficial',
        lead: 'No hay una fórmula. Estas son las áreas que más aparecen en la práctica. Con una sola no basta ni son necesarias todas: pesa el conjunto.',
        cards: [
          { title: 'Trabajo o negocio', desc: 'Un empleo estable, un negocio que depende de ti o un trabajo independiente con clientes e ingresos comprobables.' },
          { title: 'Familia', desc: 'Cónyuge, hijos o padres que viven contigo o dependen de ti en Honduras.' },
          { title: 'Estudios', desc: 'Una carrera o curso en marcha, con un calendario que te obliga a regresar.' },
          { title: 'Vivienda y bienes', desc: 'Casa propia o alquilada a tu nombre, terrenos, vehículo o proyectos que requieren tu presencia.' },
          { title: 'Vida económica coherente', desc: 'Ingresos claros, ahorros acordes al viaje y una explicación sencilla de quién paga.' },
          { title: 'Historial de viajes y comunidad', desc: 'Viajes anteriores en los que regresaste a tiempo, y participación en tu iglesia, asociación o comunidad.' },
        ],
      },
      {
        h2: 'Cómo comprobar cada lazo',
        table: {
          caption: 'Ejemplos de respaldo por tipo de lazo. Lleva solo lo que sea real y verificable.',
          head: ['Lazo', 'Con qué se comprueba', 'Error común'],
          rows: [
            ['Empleo', 'Constancia de trabajo con cargo, antigüedad y salario; boletas de pago; permiso para el viaje.', 'Una constancia que no coincide con lo que dices en el DS-160.'],
            ['Negocio propio', 'RTN, permiso de operación, facturas o contratos recientes, estados de cuenta del negocio.', 'Documentos nuevos hechos solo para la cita.'],
            ['Trabajo independiente', 'Evidencia de tus clientes e ingresos, movimientos bancarios, contratos recientes.', 'Ingresos que no se pueden demostrar de ninguna forma.'],
            ['Familia', 'Actas de matrimonio o nacimiento y evidencia de que conviven contigo o dependen de ti.', 'Presentar el vínculo como si dejar a la familia aquí resolviera por sí solo las dudas.'],
            ['Estudios', 'Constancia de estudios, matrícula y calendario académico.', 'No saber explicar cómo el viaje encaja con tus clases.'],
            ['Vivienda y bienes', 'Escritura o contrato de alquiler, recibos de servicios, registro del vehículo.', 'Documentos a nombre de otra persona sin poder explicarlo.'],
          ],
        },
      },
      {
        h2: 'Situaciones frecuentes y cómo enfocarlas',
        cards: [
          { title: 'No tengo empleo formal', desc: 'Muestra lo que sí tienes: ingresos de trabajos por cuenta propia, tu rol en la familia, estudios o proyectos. Explica con calma de qué vives.' },
          { title: 'Soy joven, sin hijos ni propiedades', desc: 'No es un impedimento por sí solo. Apóyate en tus estudios, tu trabajo, tu familia y tus planes concretos aquí.' },
          { title: 'Viajaré por primera vez', desc: 'No haber viajado no te descalifica. Lo importante es un propósito claro, un plan creíble y lazos reales.' },
          { title: 'Soy ama de casa o jubilado', desc: 'Presenta los lazos familiares, la vivienda y los documentos de quien te apoya económicamente, y declara con claridad quién paga el viaje.' },
        ],
      },
      {
        h2: 'Lo que NO es arraigo',
        bullets: [
          'Una carta de invitación o de garantía de un familiar en EE. UU. El Departamento de Estado indica que no se necesita para pedir la visa de visitante.',
          'Depositar dinero de última hora para que el saldo se vea alto.',
          'Documentos hechos solo para la cita o que no se pueden verificar.',
          'Ofrecer dejar a un hijo o a tu pareja en Honduras como “garantía” de que volverás.',
          'Memorizar un guion. Una historia verdadera, contada con tus palabras, es más sólida.',
        ],
        note: 'Presentar documentos falsos o información falsa puede causar consecuencias graves y duraderas para futuras solicitudes. Muestra solo lo que sea real.',
      },
      {
        h2: 'Cómo preparar tu arraigo paso a paso',
        steps: [
          { title: 'Haz tu inventario', desc: 'Anota los lazos que realmente tienes en cada área. Usa la lista descargable de esta guía para ordenarlos.' },
          { title: 'Reúne el respaldo', desc: 'Para cada lazo, junta el documento que lo comprueba. Si no tienes uno, no lo inventes: explícalo con tus palabras.' },
          { title: 'Revisa la coherencia', desc: 'Nombres, fechas, cargos y montos deben coincidir con tu DS-160 y con lo que dirás en la entrevista.' },
          { title: 'Prepara una frase por lazo', desc: 'Explícalo en una frase sencilla. En la entrevista hay pocos minutos.' },
          { title: 'Practica en voz alta', desc: 'Con alguien que te interrumpa y te repregunte, como lo haría el oficial.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cuántos lazos necesito para que me aprueben la visa?', a: 'No hay un número. El oficial evalúa el conjunto de tu situación y ningún lazo, por sí solo, garantiza ni descarta la visa. Lo importante es que lo que presentes sea real, coherente y fácil de explicar.' },
      { q: '¿Necesito tener propiedades para que me den la visa de turista?', a: 'No es un requisito. Una vivienda o bienes son una forma de arraigo, pero también cuentan el trabajo, la familia, los estudios y tu vida cotidiana en Honduras.' },
      { q: '¿Sirve una carta de invitación de un familiar en Estados Unidos?', a: 'El Departamento de Estado indica que no se necesita una carta de invitación para pedir la visa de visitante, y que debes calificar por tus propios lazos en tu país.' },
      { q: '¿Qué hago si me negaron la visa por no demostrar arraigo?', a: 'Una negativa 214(b) no es el final del camino, pero conviene esperar a que tu situación haya cambiado de forma real antes de volver a aplicar. Lee nuestra guía sobre qué hacer después de una negativa.' },
      { q: '¿Debo llevar todos los documentos a la entrevista?', a: 'Lleva una carpeta ordenada, pero entrega solo lo que el oficial te pida. Tus documentos respaldan lo que dices; no sustituyen tus respuestas.' },
    ],
    sources: [SRC_VISITOR, SRC_DENIALS, SRC_CFR, SRC_VISAS],
    related: ['me-negaron-la-visa-americana', 'riesgo-de-rechazo-visa-perfil', 'documentos-visa-turista-b1-b2', 'preguntas-entrevista-visa-americana', 'estados-de-cuenta-visa-americana-cuanto-dinero'],
    visaLinks: ALL_VISAS,
    ctaTitle: 'Descubre cómo se ve tu arraigo hoy',
    ctaText: 'Nuestra evaluación gratuita revisa tu perfil y te muestra qué puntos conviene fortalecer antes de pagar la tarifa.',
    download: {
      id: 'lista-arraigo',
      title: 'Descarga la lista de lazos con Honduras',
      text: 'Un PDF de 3 páginas con tu checklist de arraigo, un espacio para preparar tu explicación en una frase por lazo y una revisión final antes de la cita.',
      button: 'Descargar la lista en PDF',
    },
    help: {
      title: 'Convierte tus lazos en una historia clara',
      intro: 'Tener lazos reales es una cosa; presentarlos con claridad y coherencia es otra. Ahí podemos acompañarte.',
      points: ['Revisamos tu perfil real y te decimos qué se ve fuerte y qué conviene fortalecer.', 'Te ayudamos a ordenar tu carpeta y a practicar tus respuestas.', 'Si tu caso es complejo, un asesor lo revisa contigo antes de que pagues otra tarifa.'],
    },
  },

  // ───────────────────────────────────────────── 14
  'estados-de-cuenta-visa-americana-cuanto-dinero': {
    slug: 'estados-de-cuenta-visa-americana-cuanto-dinero',
    metaTitle: 'Estados de cuenta para la visa americana: cuánto dinero mostrar | Genius Visa',
    title: 'Estados de cuenta para la visa americana: ¿cuánto dinero y cuántos meses mostrar?',
    eyebrow: 'Guía para hondureños',
    description: 'Cuánto dinero mostrar para la visa de turista, cuántos meses de estados de cuenta llevar, cómo explicar depósitos grandes y qué hacer si otra persona paga tu viaje. Diciembre de 2026.',
    intro: 'Es una de las dudas más repetidas: “¿cuánto dinero tengo que tener en mi cuenta?”. La respuesta corta es que no existe una cifra mágica. Lo que el oficial busca es que tengas con qué pagar tu viaje y regresar, y que tu historia financiera tenga sentido. Aquí lo explicamos con calma.',
    readMinutes: 7,
    quick: [
      'Para la visa de turista no hay un saldo mínimo ni un número de meses fijados en la norma.',
      'El reglamento pide que existan arreglos financieros adecuados para realizar el viaje y regresar. El parámetro útil es el costo de tu propio viaje.',
      'Los estados de cuenta son una forma común de mostrarlo, no la única ni un requisito en sí mismos.',
      'Lo que más importa es la coherencia: ingresos, ahorros, movimientos y lo que declaras en el DS-160 deben contar la misma historia.',
      'Si alguien más paga tu viaje, es válido, pero debe quedar claro y declarado.',
    ],
    sections: [
      {
        h2: 'Qué dice la norma sobre el dinero',
        paragraphs: [
          'El reglamento de visas para visitantes temporales (22 CFR 41.31) establece que deben haberse hecho arreglos financieros adecuados para que la persona pueda realizar el propósito de su visita y salir de Estados Unidos. No define un monto ni un número de meses de estados de cuenta.',
          'Por eso, cualquier cifra que alguien te prometa como “la correcta” es una opinión, no una regla. Lo que sí puedes hacer es calcular cuánto cuesta tu viaje y mostrar que puedes cubrirlo.',
        ],
        table: {
          caption: 'Resumen: qué pide y qué no pide la norma para la visa de turista.',
          head: ['Tema', 'Qué dice la norma', 'Cómo lo aplicas'],
          rows: [
            ['Saldo mínimo', 'No fija una cantidad.', 'Compara tu saldo con el costo real de tu viaje.'],
            ['Meses de estados de cuenta', 'No fija un número.', 'Lleva movimientos continuos y reales; lo importante es que se entiendan.'],
            ['Quién paga', 'Pide arreglos financieros adecuados.', 'Puede pagar otra persona si queda claro y lo declaras.'],
            ['Carta de garantía', 'No se necesita para la visa de visitante.', 'No sustituye tus propios lazos ni tus finanzas.'],
          ],
        },
      },
      {
        h2: 'Cómo calcular cuánto necesitas mostrar',
        lead: 'Usa el costo de tu propio viaje como punto de partida. Súmalo de forma sencilla:',
        steps: [
          { title: 'Transporte', desc: 'Boletos de ida y vuelta, más traslados dentro de EE. UU.' },
          { title: 'Hospedaje', desc: 'Costo por noche multiplicado por las noches de tu viaje, o aclarar que te quedas con familiares y quién cubre eso.' },
          { title: 'Comida y gastos diarios', desc: 'Un estimado por día, multiplicado por los días del viaje.' },
          { title: 'Imprevistos', desc: 'Un margen razonable para gastos no previstos y actividades.' },
        ],
        note: 'Con ese total puedes comparar: ¿mis ingresos y mis ahorros hacen creíble que pago este viaje sin comprometer mis responsabilidades en Honduras?',
      },
      {
        h2: '¿Cuántos meses de estados de cuenta llevar?',
        paragraphs: [
          'No hay un número oficial. Muchas personas llevan los más recientes porque muestran la situación actual, pero lo que importa es que los movimientos sean reales, continuos y coherentes con tu trabajo o negocio.',
          'Si tus cuentas tienen poco movimiento porque manejas efectivo, no lo escondas: lleva otra evidencia de ingresos (boletas, facturas, contratos, constancias) y prepárate para explicarlo con naturalidad.',
        ],
      },
      {
        h2: 'Depósitos grandes: cómo explicarlos',
        paragraphs: [
          'Un depósito importante y reciente, sin explicación, puede generar dudas. Si es legítimo (la venta de un bien, un pago de un cliente, una liquidación), conserva el documento que lo respalda y prepárate para explicarlo en una o dos frases.',
          'Evita “inflar” tu saldo con dinero prestado para la cita: es una señal que puede generar dudas y que va en contra de la honestidad que se espera de ti.',
        ],
      },
      {
        h2: 'Si otra persona paga tu viaje',
        bullets: [
          'Es válido que un familiar o tu empresa cubran los gastos.',
          'Debe estar declarado en el DS-160 y coincidir con lo que digas en la entrevista.',
          'Lleva, si aplica, la relación con esa persona y evidencia de que puede cubrirlo.',
          'Aun así, tu propio arraigo con Honduras sigue siendo lo principal.',
        ],
      },
      {
        h2: 'Si eres independiente o tienes un negocio',
        paragraphs: [
          'Combina los movimientos de tus cuentas con evidencia de tu actividad: facturas, contratos, constancias de clientes, registro del negocio (RTN y permiso de operación). Separar con claridad el dinero del negocio y el personal ayuda a que tu historia se entienda.',
        ],
      },
      {
        h2: 'Si tu visa es de estudiante (F-1)',
        paragraphs: [
          'La visa de estudiante funciona distinto: el documento I-20 indica el costo estimado de tus estudios y debes poder demostrar cómo los cubrirás. Revisa nuestra guía de la visa F-1 para ese caso.',
        ],
      },
    ],
    faqs: [
      { q: '¿Hay un saldo mínimo para la visa de turista?', a: 'No. La norma pide arreglos financieros adecuados, sin fijar una cantidad. Compara tu saldo con el costo real de tu viaje y asegúrate de que tu historia financiera tenga sentido.' },
      { q: '¿Cuántos meses de estados de cuenta debo llevar?', a: 'No hay un número oficial. Lleva movimientos reales y continuos, coherentes con tu trabajo o negocio, y prepárate para explicar los depósitos grandes.' },
      { q: '¿Puede otra persona pagar mi viaje?', a: 'Sí, si queda claro y lo declaras en el DS-160. Sé capaz de explicar quién paga, por qué y con qué recursos.' },
      { q: '¿Ayuda una carta de garantía de un familiar en Estados Unidos?', a: 'El Departamento de Estado indica que no se necesita para la visa de visitante. Lo que cuenta es tu situación y tus lazos en tu país.' },
      { q: '¿Qué pasa si presento un documento falso para aparentar más dinero?', a: 'Puede tener consecuencias graves y duraderas para esta y futuras solicitudes. Presenta solo documentos reales y que puedas explicar.' },
    ],
    sources: [SRC_CFR, SRC_VISITOR, SRC_VISAS, SRC_DENIALS],
    related: ['que-es-arraigo-visa-americana-honduras', 'documentos-visa-turista-b1-b2', 'preguntas-entrevista-visa-americana', 'riesgo-de-rechazo-visa-perfil', 'costo-tiempo-visa-americana-honduras'],
    visaLinks: ALL_VISAS,
    ctaTitle: 'Revisa si tu perfil financiero tiene sentido',
    ctaText: 'Nuestra evaluación gratuita te muestra qué puntos conviene fortalecer antes de pagar la tarifa consular.',
    help: {
      title: 'Ordena tus finanzas antes de la cita',
      intro: 'No se trata de aparentar más, sino de presentar con claridad lo que sí tienes.',
      points: ['Revisamos contigo tus ingresos, ahorros y documentos con enfoque realista.', 'Te ayudamos a preparar cómo explicar depósitos o ingresos que se salen de lo común.', 'Si tu caso es complejo, un asesor lo revisa antes de que pagues otra tarifa.'],
    },
  },

  // ───────────────────────────────────────────── 15
  'renovar-visa-americana-sin-entrevista': {
    slug: 'renovar-visa-americana-sin-entrevista',
    metaTitle: 'Renovar la visa americana sin entrevista: requisitos vigentes | Genius Visa',
    title: 'Renovar la visa americana sin entrevista: quién califica hoy',
    eyebrow: 'Guía actualizada',
    description: 'Quién puede renovar la visa de turista B1/B2 sin entrevista, el plazo de 12 meses, los requisitos vigentes y qué hacer si te piden entrevista. Basada en la actualización del Departamento de Estado vigente desde el 1 de octubre de 2025.',
    intro: 'Mucha gente sigue creyendo que puede renovar su visa sin entrevista hasta 48 meses después de que venció. Esa regla cambió. Hoy el plazo es mucho más corto y se piden más condiciones. Aquí te explicamos quién puede calificar, cómo comprobarlo y qué hacer si te toca entrevista.',
    readMinutes: 6,
    quick: [
      'Desde el 1 de octubre de 2025, la renovación de B-1/B-2 sin entrevista aplica a quien renueva dentro de los 12 meses posteriores al vencimiento de su visa anterior.',
      'La visa anterior debe haberse emitido por la vigencia completa, y quien la renueva debía tener al menos 18 años cuando se la emitieron.',
      'También debes aplicar en tu país de nacionalidad o residencia, no haber tenido una negativa sin superar, y no tener ninguna inelegibilidad aparente o posible.',
      'Aun si calificas, el oficial puede pedirte entrevista por cualquier motivo.',
      'Los menores de 14 y mayores de 79 años, por lo general, ya requieren entrevista.',
    ],
    sections: [
      {
        h2: 'Qué cambió y desde cuándo',
        paragraphs: [
          'El Departamento de Estado actualizó las categorías que pueden recibir exención de entrevista. El cambio rige desde el 1 de octubre de 2025 y reemplaza las reglas anteriores. Antes, la guía de diciembre de 2023 permitía renovar sin entrevista dentro de los 48 meses posteriores al vencimiento de la visa anterior.',
        ],
        table: {
          caption: 'Comparación entre la regla anterior y la actual para renovar la visa de turista.',
          head: ['Tema', 'Antes (guía de 2023)', 'Ahora (desde el 1 de octubre de 2025)'],
          rows: [
            ['Plazo desde el vencimiento', 'Hasta 48 meses.', 'Dentro de los 12 meses.'],
            ['Edad', 'Existían excepciones por edad.', 'Menores de 14 y mayores de 79 años, por lo general, requieren entrevista.'],
            ['Entrevista', 'Se podía omitir con más facilidad.', 'El oficial puede exigirla por cualquier motivo.'],
          ],
        },
      },
      {
        h2: 'Los requisitos para renovar sin entrevista',
        lead: 'Según la actualización oficial, además de renovar una visa B-1, B-2 o B1/B2, debes cumplir todo lo siguiente:',
        cards: [
          { title: 'Dentro de los 12 meses', desc: 'Tu nueva solicitud debe hacerse dentro de los 12 meses posteriores al vencimiento de la visa anterior.' },
          { title: 'Visa de vigencia completa', desc: 'La visa anterior debe haberse emitido por la vigencia completa.' },
          { title: 'Mayor de 18 al emitirse', desc: 'Debías tener al menos 18 años cuando te emitieron la visa anterior.' },
          { title: 'Aplicar en tu país', desc: 'Debes solicitar en tu país de nacionalidad o de residencia habitual.' },
          { title: 'Sin negativas sin superar', desc: 'Nunca te han negado una visa, salvo que esa negativa se haya superado o dispensado.' },
          { title: 'Sin inelegibilidades', desc: 'No debe haber ninguna inelegibilidad aparente o posible en tu caso.' },
        ],
        note: 'Aun cumpliendo todo, el Departamento de Estado aclara que los oficiales consulares pueden exigir entrevista presencial caso por caso, por cualquier motivo.',
      },
      {
        h2: 'Cómo saber si calificas',
        steps: [
          { title: 'Revisa tu visa anterior', desc: 'Mira la fecha de vencimiento en tu visa y cuenta si han pasado menos de 12 meses.' },
          { title: 'Confirma la categoría', desc: 'Debe ser B-1, B-2 o B1/B2. Otras categorías tienen reglas distintas.' },
          { title: 'Repasa tus condiciones', desc: 'Edad al emitirse, país de solicitud, ausencia de negativas pendientes de superar y de otros problemas.' },
          { title: 'Sigue el sistema de citas', desc: 'El sistema de citas de la Embajada te hará preguntas para determinar tu tipo de trámite. Responde con honestidad y sigue sus instrucciones.' },
        ],
      },
      {
        h2: 'Si tu visa venció hace más de 12 meses',
        paragraphs: [
          'En ese caso ya no calificas para la exención por renovación y, por lo general, deberás pasar por una entrevista presencial como en una solicitud nueva. Prepárate con tiempo: revisa tu arraigo, tus documentos y tus respuestas.',
        ],
      },
      {
        h2: 'Si te piden entrevista aunque creías calificar',
        bullets: [
          'Es una decisión que el oficial puede tomar caso por caso.',
          'No significa que te hayan negado la visa.',
          'Prepárate como para una entrevista normal: propósito del viaje, trabajo, familia y coherencia con tu DS-160.',
          'Mantén tus documentos ordenados, pero entrega solo lo que te pidan.',
        ],
      },
    ],
    faqs: [
      { q: '¿Todavía puedo renovar sin entrevista hasta 48 meses después de que venció mi visa?', a: 'No. Esa regla fue reemplazada. Desde el 1 de octubre de 2025 el plazo es de 12 meses, y se piden además otras condiciones.' },
      { q: '¿La exención de entrevista aplica a la visa de estudiante F-1?', a: 'La actualización de septiembre de 2025 menciona la renovación de B-1/B-2 y de la tarjeta de cruce fronterizo, además de algunos casos diplomáticos y oficiales. Si tienes otra categoría, consulta la página del Departamento de Estado.' },
      { q: '¿Y si tengo más de 79 años o mi hijo es menor de 14?', a: 'Por lo general, los menores de 14 y mayores de 79 años ya requieren entrevista presencial, salvo las excepciones que indique el Departamento de Estado.' },
      { q: '¿Pierdo la tarifa consular si me piden entrevista?', a: 'No. Pedir entrevista no es una negativa. Revisa en la página de la Embajada cómo se maneja el pago y la cita para tu caso.' },
      { q: '¿Puedo asegurar que me aprobarán la renovación?', a: 'No. Nadie puede garantizar el resultado: la decisión final corresponde siempre a las autoridades consulares.' },
    ],
    sources: [SRC_WAIVER, SRC_WAIVER_2023, SRC_VISAS, SRC_VISITOR],
    related: ['preguntas-entrevista-visa-americana', 'costo-tiempo-visa-americana-honduras', 'como-llenar-ds-160-sin-errores', 'documentos-visa-turista-b1-b2', 'que-es-arraigo-visa-americana-honduras'],
    visaLinks: ALL_VISAS,
    ctaTitle: 'Revisa tu caso antes de renovar',
    ctaText: 'Es gratis, en línea y te muestra qué puntos conviene tener claros antes de pagar la tarifa.',
    help: {
      title: 'Renueva con la información correcta',
      intro: 'Las reglas de renovación cambiaron y todavía circula información vieja. Verificar tu caso a tiempo evita pagos y citas innecesarias.',
      points: ['Revisamos contigo la fecha, la categoría y las condiciones de tu visa anterior.', 'Te ayudamos a preparar tu entrevista si te toca.', 'Si tu caso es complejo, un asesor lo revisa contigo.'],
    },
  },
}
