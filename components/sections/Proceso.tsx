import { PASOS, WHATSAPP } from '@/lib/contenido'

export default function Proceso() {
  return (
    <>
      <section className="banda">
        <div className="container banda__fila">
          <h2>¿Tienes un equipo o una empresa?</h2>
          <div>
            <p className="lead">Cotización personalizada sin costo, con asesoría en diseño incluida.</p>
            <a href="#cotizar" className="btn btn--sobre-rojo">Cotizar ahora</a>
          </div>
        </div>
      </section>
      <section id="proceso" className="proceso container">
        <h2>Así trabajamos</h2>
        <ol>
          {PASOS.map(({ titulo, texto }) => (
            <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>
          ))}
        </ol>
        <div className="proceso__pie">
          <p className="lead">Producción en 12 a 18 días hábiles, según el volumen.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">Hablar con un asesor</a>
        </div>
      </section>
    </>
  )
}
