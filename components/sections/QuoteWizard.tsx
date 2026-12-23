'use client'

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import {
  CANTIDAD_MAX, CANTIDAD_MIN, IMAGEN_MAX_BYTES, TIPOS,
  enlaceWhatsApp, esEmailValido, esWhatsAppValido, normalizarWhatsApp,
  type Campo, type Errores, type Tipo,
} from '@/lib/cotizacion'
import { EVENTO_TIPO } from '@/lib/elegirTipo'
import { WHATSAPP } from '@/lib/contenido'

const PASOS = ['Tipo', 'Cantidad', 'Contacto'] as const
const SLIDER_MAX = 500
const PASO_DE: Record<Campo, number> = { sport: 0, quantity: 1, teamName: 2, whatsapp: 2, email: 2, image: 2 }
const DETALLE: Record<Tipo, string> = {
  'Fútbol': 'Cancha 11 y fútbol sala',
  'Escuela de formación': 'Entrenamiento y competencia',
  'Dotación': 'Empresarial e institucional',
}
const MENSAJES: Record<string, string> = {
  rate_limited: 'Recibimos varias solicitudes seguidas desde tu conexión. Espera unos minutos o escríbenos por WhatsApp.',
  too_large: 'La imagen es muy pesada. Prueba con una de menos de 4 MB.',
}
const FALLO = 'No pudimos enviar tu solicitud. Tus datos siguen aquí: inténtalo de nuevo o envíalos por WhatsApp.'

interface Datos { sport: Tipo | null; quantity: string; teamName: string; whatsapp: string; email: string }
const INICIAL: Datos = { sport: null, quantity: '20', teamName: '', whatsapp: '', email: '' }

function revisar(paso: number, d: Datos): Errores {
  const e: Errores = {}
  if (paso === 0 && !d.sport) e.sport = 'Elige el tipo de uniforme.'
  if (paso === 1) {
    const n = Number(d.quantity)
    if (!Number.isInteger(n) || n < CANTIDAD_MIN || n > CANTIDAD_MAX) e.quantity = `Escribe una cantidad desde ${CANTIDAD_MIN} unidades.`
  }
  if (paso === 2) {
    if (!d.teamName.trim()) e.teamName = 'Escribe el nombre del equipo o la empresa.'
    if (!esWhatsAppValido(d.whatsapp)) e.whatsapp = 'Escribe un celular de 10 dígitos que empiece por 3.'
    if (d.email.trim() && !esEmailValido(d.email.trim())) e.email = 'Revisa el correo: nombre@dominio.com.'
  }
  return e
}

export default function QuoteWizard() {
  const [paso, setPaso] = useState(0)
  const [datos, setDatos] = useState<Datos>(INICIAL)
  const [imagen, setImagen] = useState<File | null>(null)
  const [errores, setErrores] = useState<Errores>({})
  const [enviando, setEnviando] = useState(false)
  const [fallo, setFallo] = useState('')
  const [enviado, setEnviado] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const enfocar = useRef(false)

  useEffect(() => {
    const alElegir = (e: Event) => {
      setDatos(d => ({ ...d, sport: (e as CustomEvent<Tipo>).detail }))
      setErrores({})
      setEnviado(false)
      setPaso(0)
    }
    window.addEventListener(EVENTO_TIPO, alElegir)
    return () => window.removeEventListener(EVENTO_TIPO, alElegir)
  }, [])

  // Al cambiar de paso el botón pulsado deja de existir: el foco pasa al título nuevo.
  useEffect(() => {
    if (!enfocar.current) return
    enfocar.current = false
    titulo.current?.focus()
  }, [paso, enviado])

  function cambiar(campo: keyof Datos, valor: string) {
    setDatos(d => ({ ...d, [campo]: valor }))
    setErrores(e => ({ ...e, [campo]: undefined }))
  }

  function irA(n: number) {
    enfocar.current = true
    setPaso(n)
  }

  function mostrarErrores(e: Errores) {
    setErrores(e)
    const primero = (Object.keys(e) as Campo[])[0]
    if (PASO_DE[primero] !== paso) return irA(PASO_DE[primero])
    form.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus()
  }

  function elegirImagen(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0]
    if (!archivo) return
    if (archivo.size > IMAGEN_MAX_BYTES) {
      e.target.value = ''
      setImagen(null)
      setErrores(x => ({ ...x, image: 'La imagen supera el límite de 4 MB.' }))
      return
    }
    setImagen(archivo)
    setErrores(x => ({ ...x, image: undefined }))
  }

  async function alEnviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (enviando) return
    const encontrados = revisar(paso, datos)
    if (Object.keys(encontrados).length > 0) return mostrarErrores(encontrados)
    if (paso < 2) return irA(paso + 1)

    const cuerpo = new FormData()
    cuerpo.append('sport', datos.sport ?? '')
    cuerpo.append('quantity', datos.quantity)
    cuerpo.append('teamName', datos.teamName)
    cuerpo.append('whatsapp', normalizarWhatsApp(datos.whatsapp))
    cuerpo.append('email', datos.email.trim())
    cuerpo.append('sitio_web', String(new FormData(e.currentTarget).get('sitio_web') ?? ''))
    if (imagen) cuerpo.append('image', imagen)

    setEnviando(true)
    setFallo('')
    try {
      const res = await fetch('/api/cotizar', { method: 'POST', body: cuerpo })
      if (res.ok) {
        enfocar.current = true
        setEnviado(true)
        return
      }
      const r = await res.json().catch(() => ({}))
      if (r.errores) mostrarErrores(r.errores)
      else setFallo(MENSAJES[r.error] ?? FALLO)
    } catch {
      setFallo(FALLO)
    } finally {
      setEnviando(false)
    }
  }

  const cantidad = Number(datos.quantity) || 0
  const sumar = (n: number) =>
    cambiar('quantity', String(Math.min(CANTIDAD_MAX, Math.max(CANTIDAD_MIN, cantidad + n))))
  const enlace = datos.sport
    ? enlaceWhatsApp({ sport: datos.sport, quantity: cantidad, teamName: datos.teamName.trim() || 'mi equipo' })
    : WHATSAPP

  return (
    <section id="cotizar" className="cotizar">
      <div className="container cotizar__fila">
        <div className="cotizar__intro">
          <h2>Consigue tu cotización</h2>
          <p className="lead">Te respondemos en menos de 24 horas.</p>
          <p>Pedido mínimo: {CANTIDAD_MIN} unidades. El precio por unidad baja con el volumen.</p>
          <a className="enlace" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Prefiero escribir por WhatsApp</a>
        </div>

        {enviado && datos.sport ? (
          <div className="ficha">
            <h3 ref={titulo} tabIndex={-1}>Recibimos tu solicitud</h3>
            <p>
              Son {datos.quantity} uniformes ({datos.sport}) para {datos.teamName}. Te contactaremos en menos de 24 horas
              al +57 {normalizarWhatsApp(datos.whatsapp)}.
            </p>
            <div className="ficha__acciones">
              <a className="btn btn--primary" href={enlace} target="_blank" rel="noopener noreferrer">Confirmar por WhatsApp</a>
              <button type="button" className="btn btn--secondary" onClick={() => {
                setDatos(INICIAL); setImagen(null); setEnviado(false); irA(0)
              }}>Pedir otra</button>
            </div>
          </div>
        ) : (
          <form ref={form} className="ficha" onSubmit={alEnviar} noValidate>
            <ol className="pasos" aria-label="Pasos">
              {PASOS.map((p, i) => (
                <li key={p} aria-current={i === paso ? 'step' : undefined} className={i <= paso ? 'is-hecho' : undefined}>{p}</li>
              ))}
            </ol>

            {paso === 0 && (
              <fieldset className="tipos" aria-describedby={errores.sport ? 'e-sport' : undefined}>
                <legend><h3 ref={titulo} tabIndex={-1}>¿Qué uniforme buscas?</h3></legend>
                {TIPOS.map(t => (
                  <label key={t}>
                    <input type="radio" name="sport" value={t} checked={datos.sport === t} onChange={() => cambiar('sport', t)} />
                    <span><strong>{t}</strong>{DETALLE[t]}</span>
                  </label>
                ))}
                <MensajeError id="e-sport">{errores.sport}</MensajeError>
              </fieldset>
            )}

            {paso === 1 && (
              <div>
                <h3 ref={titulo} tabIndex={-1}>¿Cuántos uniformes necesitas?</h3>
                <div className="cantidad">
                  <button type="button" aria-label="Quitar uno" disabled={cantidad <= CANTIDAD_MIN} onClick={() => sumar(-1)}>−</button>
                  <input name="quantity" inputMode="numeric" autoComplete="off" aria-label="Cantidad de uniformes" value={datos.quantity}
                    aria-invalid={!!errores.quantity} aria-describedby={errores.quantity ? 'e-quantity' : undefined}
                    onChange={e => cambiar('quantity', e.target.value.replace(/\D/g, '').slice(0, 6))} />
                  <button type="button" aria-label="Agregar uno" onClick={() => sumar(1)}>+</button>
                </div>
                <input type="range" min={CANTIDAD_MIN} max={SLIDER_MAX} step={1} aria-label="Ajustar cantidad"
                  value={Math.min(SLIDER_MAX, Math.max(CANTIDAD_MIN, cantidad))}
                  onChange={e => cambiar('quantity', e.target.value)} />
                <p className="nota">¿Más de {SLIDER_MAX}? Escribe la cantidad.</p>
                <MensajeError id="e-quantity">{errores.quantity}</MensajeError>
              </div>
            )}

            {paso === 2 && (
              <div className="campos">
                <h3 ref={titulo} tabIndex={-1}>¿Cómo te contactamos?</h3>
                <CampoTexto campo="teamName" etiqueta="Nombre del equipo o empresa" autoComplete="organization" maxLength={120}
                  valor={datos.teamName} error={errores.teamName} onChange={cambiar} />
                <CampoTexto campo="whatsapp" etiqueta="Celular con WhatsApp" type="tel" autoComplete="tel-national" maxLength={20}
                  valor={datos.whatsapp} error={errores.whatsapp} onChange={cambiar} />
                <CampoTexto campo="email" etiqueta="Correo (opcional)" type="email" autoComplete="email" maxLength={254}
                  valor={datos.email} error={errores.email} onChange={cambiar} />
                <div className="campo">
                  <label htmlFor="q-image">Imagen de referencia (opcional, hasta 4 MB)</label>
                  {imagen ? (
                    <p className="archivo">
                      <span>{imagen.name}</span>
                      <button type="button" className="enlace" onClick={() => setImagen(null)}>Quitar imagen</button>
                    </p>
                  ) : (
                    <input id="q-image" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif"
                      aria-describedby={errores.image ? 'e-image' : undefined} onChange={elegirImagen} />
                  )}
                  <MensajeError id="e-image">{errores.image}</MensajeError>
                </div>
              </div>
            )}

            <div className="trampa" aria-hidden="true">
              <label>No llenes este campo<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div role="alert">
              {fallo && (
                <p className="fallo">{fallo} <a href={enlace} target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a></p>
              )}
            </div>

            <div className="ficha__acciones">
              <button type="submit" className="btn btn--primary" aria-busy={enviando}>
                {enviando ? 'Enviando' : paso === 2 ? 'Solicitar cotización' : 'Siguiente'}
              </button>
              {paso > 0 && (
                <button type="button" className="btn btn--secondary" disabled={enviando} onClick={() => irA(paso - 1)}>Atrás</button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function MensajeError({ id, children }: { id: string; children: ReactNode }) {
  return children ? <p id={id} className="error" role="alert">{children}</p> : null
}

function CampoTexto({ campo, etiqueta, valor, error, onChange, ...resto }: {
  campo: 'teamName' | 'whatsapp' | 'email'
  etiqueta: string
  valor: string
  error?: string
  onChange: (campo: keyof Datos, valor: string) => void
  type?: string
  autoComplete: string
  maxLength: number
}) {
  return (
    <div className="campo">
      <label htmlFor={`q-${campo}`}>{etiqueta}</label>
      <input id={`q-${campo}`} name={campo} value={valor} aria-invalid={!!error}
        aria-describedby={error ? `e-${campo}` : undefined} onChange={e => onChange(campo, e.target.value)} {...resto} />
      <MensajeError id={`e-${campo}`}>{error}</MensajeError>
    </div>
  )
}
