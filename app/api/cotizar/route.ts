import { NextRequest, NextResponse } from 'next/server'
import { construirCorreo, validarCotizacion } from '@/lib/cotizacion'

const EMAIL_TO = process.env.COTIZACIONES_TO || 'ventas@attle.com.co'
// onboarding@resend.dev es el remitente de pruebas de Resend: para producción, define COTIZACIONES_FROM.
const EMAIL_FROM = process.env.COTIZACIONES_FROM || 'Attle Cotizador <onboarding@resend.dev>'

const CUERPO_MAX_BYTES = 5 * 1024 * 1024
const VENTANA_MS = 10 * 60 * 1000
const MAX_POR_VENTANA = 5
// Vive en memoria de cada instancia: frena ráfagas, no reemplaza un firewall.
const intentos = new Map<string, number[]>()

function superaLimite(ip: string): boolean {
  const ahora = Date.now()
  for (const [clave, marcas] of intentos) {
    if (ahora - marcas[marcas.length - 1] > VENTANA_MS) intentos.delete(clave)
  }
  const recientes = (intentos.get(ip) ?? []).filter(t => ahora - t < VENTANA_MS)
  if (recientes.length >= MAX_POR_VENTANA) return true
  intentos.set(ip, [...recientes, ahora])
  return false
}

const error = (codigo: string, status: number, extra = {}) =>
  NextResponse.json({ error: codigo, ...extra }, { status })

export async function POST(req: NextRequest) {
  if (Number(req.headers.get('content-length') ?? 0) > CUERPO_MAX_BYTES) return error('too_large', 413)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return error('invalid_body', 400)
  }

  // Campo trampa: una persona no lo ve, un bot lo llena. Se responde ok para no darle pistas.
  if (form.get('sitio_web')) return NextResponse.json({ ok: true })

  const resultado = await validarCotizacion(form)
  if (resultado.ok === false) return error('validation', 400, { errores: resultado.errores })

  const ip = req.headers.get('x-nf-client-connection-ip')
    ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim()
    ?? 'desconocida'
  if (superaLimite(ip)) return error('rate_limited', 429)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn('[cotizar] RESEND_API_KEY no configurada: revisa las variables de entorno en Netlify')
    return error('email_not_configured', 503)
  }

  const { datos } = resultado
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [EMAIL_TO],
        reply_to: datos.email || undefined,
        ...construirCorreo(datos),
        attachments: datos.image
          ? [{ filename: datos.image.nombre, content: Buffer.from(datos.image.bytes).toString('base64') }]
          : undefined,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      console.error('[cotizar] Resend respondió', res.status, await res.text())
      return error('send_failed', 502)
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[cotizar] No se pudo contactar a Resend:', err)
    return error('send_failed', 502)
  }
}
