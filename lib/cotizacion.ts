export const TIPOS = ['Fútbol', 'Escuela de formación', 'Dotación'] as const
export type Tipo = (typeof TIPOS)[number]

export const WHATSAPP_ATTLE = '573178888966'
export const CANTIDAD_MIN = 10
export const CANTIDAD_MAX = 100_000
export const IMAGEN_MAX_BYTES = 4 * 1024 * 1024

export interface Cotizacion {
  sport: Tipo
  quantity: number
  teamName: string
  whatsapp: string
  email: string
  image: { nombre: string; bytes: Uint8Array } | null
}

export type Campo = 'sport' | 'quantity' | 'teamName' | 'whatsapp' | 'email' | 'image'
export type Errores = Partial<Record<Campo, string>>
export type Resultado = { ok: true; datos: Cotizacion } | { ok: false; errores: Errores }

export function normalizarWhatsApp(valor: string): string {
  const digitos = valor.replace(/\D/g, '')
  return digitos.length === 12 && digitos.startsWith('57') ? digitos.slice(2) : digitos
}

export const esWhatsAppValido = (valor: string) => /^3\d{9}$/.test(normalizarWhatsApp(valor))
export const esEmailValido = (valor: string) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(valor)

/** Reconoce la imagen por su contenido: el tipo que declara el navegador se puede falsificar. */
function extensionDe(b: Uint8Array): string | null {
  const ascii = (desde: number, hasta: number) => String.fromCharCode(...b.slice(desde, hasta))
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (b[0] === 0x89 && ascii(1, 4) === 'PNG') return 'png'
  if (ascii(0, 4) === 'GIF8') return 'gif'
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'webp'
  return null
}

export async function validarCotizacion(form: FormData): Promise<Resultado> {
  const texto = (campo: string) => {
    const v = form.get(campo)
    return typeof v === 'string' ? v.trim() : ''
  }
  const errores: Errores = {}

  const sport = TIPOS.find(t => t === texto('sport'))
  if (!sport) errores.sport = 'Elige el tipo de uniforme.'

  const quantity = /^\d+$/.test(texto('quantity')) ? Number(texto('quantity')) : NaN
  if (!(quantity >= CANTIDAD_MIN && quantity <= CANTIDAD_MAX)) {
    errores.quantity = `Escribe una cantidad desde ${CANTIDAD_MIN} unidades.`
  }

  const teamName = texto('teamName').replace(/\s+/g, ' ')
  if (!teamName) errores.teamName = 'Escribe el nombre del equipo o la empresa.'
  else if (teamName.length > 120) errores.teamName = 'El nombre admite hasta 120 caracteres.'

  const whatsapp = normalizarWhatsApp(texto('whatsapp'))
  if (!esWhatsAppValido(whatsapp)) errores.whatsapp = 'Escribe un celular de 10 dígitos que empiece por 3.'

  const email = texto('email')
  if (email && (email.length > 254 || !esEmailValido(email))) errores.email = 'Revisa el correo: nombre@dominio.com.'

  let image: Cotizacion['image'] = null
  const archivo = form.get('image')
  if (archivo && typeof archivo !== 'string' && archivo.size > 0) {
    if (archivo.size > IMAGEN_MAX_BYTES) errores.image = 'La imagen supera el límite de 4 MB.'
    else {
      const bytes = new Uint8Array(await archivo.arrayBuffer())
      const extension = extensionDe(bytes)
      if (extension) image = { nombre: `referencia.${extension}`, bytes }
      else errores.image = 'Sube una imagen JPG, PNG, WEBP o GIF.'
    }
  }

  if (!sport || Object.keys(errores).length > 0) return { ok: false, errores }
  return { ok: true, datos: { sport, quantity, teamName, whatsapp, email, image } }
}

export function escapeHtml(s: string): string {
  const mapa: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return s.replace(/[&<>"']/g, c => mapa[c])
}

export function enlaceWhatsApp(d: Pick<Cotizacion, 'sport' | 'quantity' | 'teamName'>): string {
  const texto = `Hola Attle, quiero cotizar ${d.quantity} uniformes (${d.sport}) para ${d.teamName}.`
  return `https://wa.me/${WHATSAPP_ATTLE}?text=${encodeURIComponent(texto)}`
}

export function construirCorreo(d: Cotizacion): { subject: string; html: string } {
  const fila = (etiqueta: string, valor: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#666;font-size:13px;width:38%;vertical-align:top">${etiqueta}</td>
      <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111;font-size:15px">${escapeHtml(valor)}</td>
    </tr>`
  const saludo = encodeURIComponent(`Hola, te escribimos de Attle por tu cotización de ${d.quantity} uniformes para ${d.teamName}.`)

  return {
    subject: `Cotización: ${d.teamName}, ${d.quantity} uniformes (${d.sport})`,
    html: `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f5f5f5">
    <h1 style="background:#CC0000;color:#fff;margin:0;padding:16px 24px;font-size:18px">Nueva cotización</h1>
    <div style="background:#fff;padding:24px">
      <table style="width:100%;border-collapse:collapse">
        ${fila('Equipo o empresa', d.teamName)}
        ${fila('Tipo', d.sport)}
        ${fila('Cantidad', `${d.quantity} uniformes`)}
        ${fila('WhatsApp', `+57 ${d.whatsapp}`)}
        ${d.email ? fila('Correo', d.email) : ''}
        ${d.image ? fila('Imagen de referencia', 'Adjunta a este correo') : ''}
      </table>
      <p style="margin:24px 0 0"><a href="https://wa.me/57${d.whatsapp}?text=${saludo}" style="color:#CC0000;font-size:15px">Responder al cliente por WhatsApp</a></p>
    </div>
  </div>`,
  }
}
