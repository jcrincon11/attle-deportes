import { CONTACTO, ENLACES } from '@/lib/contenido'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Footer() {
  return (
    <footer id="contacto" className="pie">
      <div className="container">
        <h2>{CONTACTO.empresa}</h2>
        <div className="pie__grid">
          <address>
            <strong>{CONTACTO.sede}</strong>
            <span>{CONTACTO.calle}</span>
            <span>{CONTACTO.ciudad}</span>
            <a href={CONTACTO.mapa} {...externo}>Cómo llegar</a>
          </address>
          <div>
            <strong>Horario</strong>
            {CONTACTO.horario.map(h => <span key={h}>{h}</span>)}
          </div>
          <div>
            <strong>Ventas</strong>
            {CONTACTO.telefonos.map(t => <a key={t.href} href={t.href}>{t.numero}</a>)}
            <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
          </div>
          <div>
            <strong>Redes</strong>
            {CONTACTO.redes.map(r => <a key={r.nombre} href={r.href} {...externo}>{r.nombre}</a>)}
          </div>
        </div>
        <div className="pie__legal">
          <p>© {new Date().getFullYear()} {CONTACTO.empresa}. Fabricado con orgullo en Colombia.</p>
          <nav aria-label="Pie de página">
            {ENLACES.slice(0, 3).map(({ texto, href }) => <a key={href} href={href}>{texto}</a>)}
            <a href="#cotizar">Cotizar</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
