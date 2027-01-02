/**
 * Interruptor de temporada. Cambia SEASON y listo:
 *   'christmas' = detalles navideños (saludo, nieve, trineo, gorro en WhatsApp, música).
 *   'newyear'   = Año Nuevo 2027 (cuenta regresiva, fuegos artificiales, avión con la bandera de Honduras y pancarta 2027, regalos, globos, esferas, gorro de fiesta).
 *   'reyes'     = Día de Reyes (dunas, estrella de Belén, reyes en camello, pesebre, ofrendas, corona).
 *   null        = el sitio normal, con el avión de la bandera de Honduras cruzando la portada (sin pancarta).
 */
export type Season = 'christmas' | 'newyear' | 'reyes' | null
export const SEASON = 'reyes' as Season

export const CHRISTMAS_THEME = SEASON === 'christmas'
export const NEWYEAR_THEME = SEASON === 'newyear'
export const KINGS_THEME = SEASON === 'reyes'
/** Avión de Honduras: en Año Nuevo (con pancarta 2027) y con el sitio normal (sin pancarta). */
export const HONDURAS_PLANE = NEWYEAR_THEME || SEASON === null

/**
 * Música de Año Nuevo. Primero subir la canción (con licencia de uso comercial) a public/audio/ano-nuevo.mp3
 * y después cambiar false por true. Con false no aparece el botón ni se descarga nada.
 */
export const NEWYEAR_MUSIC: boolean = true

/**
 * Música de Día de Reyes: basta con subir la canción (con licencia de uso comercial) a public/audio/reyes.mp3.
 * El botón aparece solo al publicarse; sin el archivo no hay botón ni se descarga nada.
 */
export const KINGS_MUSIC = process.env.NEXT_PUBLIC_REYES_MUSIC === '1'

/** Dorado metálico para el botón principal (se usa en la portada en español y en inglés). */
export const GOLD_BUTTON =
  'bg-[linear-gradient(100deg,#B8862B_0%,#F3DC93_32%,#D9B04E_58%,#F6E3A4_80%,#B8862B_100%)] text-[#122a2a] shadow-[0_8px_26px_rgba(227,190,90,0.35),inset_0_1px_0_rgba(255,255,255,0.55)]'
