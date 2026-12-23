import type { Tipo } from './cotizacion'

export const EVENTO_TIPO = 'attle:tipo'

/** Un producto le avisa al cotizador qué tipo de uniforme dejar marcado. */
export function elegirTipo(tipo: Tipo) {
  window.dispatchEvent(new CustomEvent<Tipo>(EVENTO_TIPO, { detail: tipo }))
}
