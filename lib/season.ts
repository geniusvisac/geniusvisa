/**
 * Interruptor de temporada. Cambia SEASON y listo:
 *   'christmas' = detalles navideños (saludo, nieve, trineo, gorro en WhatsApp, música).
 *   'newyear'   = Año Nuevo 2027 (saludo con cuenta regresiva, destellos dorados, avión con cinta "2027", gorro de fiesta).
 *   null        = el sitio vuelve a su aspecto normal.
 */
export type Season = 'christmas' | 'newyear' | null
export const SEASON: Season = 'newyear'

export const CHRISTMAS_THEME = SEASON === 'christmas'
export const NEWYEAR_THEME = SEASON === 'newyear'
