import Image from 'next/image'
import { CIFRAS, FOTO_HERO } from '@/lib/contenido'

export default function Hero() {
  return (
    <>
      <section id="inicio" className="hero">
        <div className="hero__texto">
          <h1>
            <span>Viste al</span> <span>campeón</span> <span>que hay en ti</span>
          </h1>
          <p className="lead">Uniformes deportivos con diseño personalizado y producción en Colombia.</p>
          <div className="acciones">
            <a href="#cotizar" className="btn btn--primary">Cotizar mi uniforme</a>
            <a href="#productos" className="btn btn--secondary">Ver productos</a>
          </div>
        </div>
        <div className="hero__foto">
          <Image src={FOTO_HERO.src} alt={FOTO_HERO.alt} fill preload fetchPriority="high" sizes="(min-width: 60rem) 45vw, 100vw" />
        </div>
      </section>
      <section className="cifras container" aria-label="Attle en cifras">
        <dl>
          {CIFRAS.map(({ valor, texto }) => (
            <div key={texto}><dt>{texto}</dt><dd>{valor}</dd></div>
          ))}
        </dl>
      </section>
    </>
  )
}
