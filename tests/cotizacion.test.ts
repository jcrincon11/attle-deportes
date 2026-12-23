import { test } from 'node:test'
import assert from 'node:assert/strict'
import { construirCorreo, enlaceWhatsApp, escapeHtml, validarCotizacion } from '../lib/cotizacion.ts'

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0])

function form(cambios: Record<string, string | File> = {}) {
  const f = new FormData()
  const base = { sport: 'Fútbol', quantity: '18', teamName: 'Club Prueba', whatsapp: '3001234567' }
  for (const [k, v] of Object.entries({ ...base, ...cambios })) f.append(k, v)
  return f
}

async function errores(f: FormData) {
  const r = await validarCotizacion(f)
  assert.equal(r.ok, false)
  return r.ok ? {} : r.errores
}

test('acepta una solicitud válida con cantidad que no es múltiplo de 10', async () => {
  const r = await validarCotizacion(form())
  assert.ok(r.ok)
  assert.equal(r.datos.quantity, 18)
  assert.equal(r.datos.image, null)
})

test('rechaza el formulario vacío y nombra cada campo', async () => {
  assert.deepEqual(Object.keys(await errores(new FormData())).sort(), ['quantity', 'sport', 'teamName', 'whatsapp'])
})

test('normaliza el WhatsApp con espacios y prefijo', async () => {
  for (const n of ['300 123 4567', '+57 300 123 4567', '573001234567']) {
    const r = await validarCotizacion(form({ whatsapp: n }))
    assert.ok(r.ok, n)
    assert.equal(r.datos.whatsapp, '3001234567')
  }
  assert.ok((await errores(form({ whatsapp: '12345' }))).whatsapp)
})

test('valida cantidad, tipo, correo y largo del nombre', async () => {
  for (const q of ['9', '0', '-5', 'abc', '10.5', '100001']) assert.ok((await errores(form({ quantity: q }))).quantity, q)
  assert.ok((await errores(form({ sport: 'Ciclismo' }))).sport)
  assert.ok((await errores(form({ email: 'no-es-correo' }))).email)
  assert.ok((await errores(form({ email: 'a@b.co\r\nBcc: x@y.co' }))).email)
  assert.ok((await errores(form({ teamName: 'x'.repeat(121) }))).teamName)
})

test('acepta una imagen real y rechaza archivos falsos o pesados', async () => {
  const buena = await validarCotizacion(form({ image: new File([PNG], 'a.png', { type: 'image/png' }) }))
  assert.ok(buena.ok && buena.datos.image)
  assert.ok((await errores(form({ image: new File(['<script>'], 'a.png', { type: 'image/png' }) }))).image)
  const pesada = new Uint8Array(4 * 1024 * 1024 + 1); pesada.set(PNG)
  assert.ok((await errores(form({ image: new File([pesada], 'b.png', { type: 'image/png' }) }))).image)
})

test('el correo escapa HTML, deja el asunto en una línea y responde al cliente', async () => {
  assert.equal(escapeHtml(`<a href="x">&'`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;')
  const r = await validarCotizacion(form({ teamName: '<img src=x>\nBcc: y' }))
  assert.ok(r.ok)
  const correo = construirCorreo(r.datos)
  assert.ok(!correo.html.includes('<img'))
  assert.ok(!/[\r\n]/.test(correo.subject))
  assert.ok(correo.html.includes('https://wa.me/573001234567?'))
})

test('el enlace de WhatsApp lleva los datos del cliente a Attle', () => {
  const url = new URL(enlaceWhatsApp({ sport: 'Dotación', quantity: 25, teamName: 'A&B' }))
  assert.equal(url.pathname, '/573178888966')
  assert.match(url.searchParams.get('text') ?? '', /25 uniformes.*Dotación.*A&B/)
})
