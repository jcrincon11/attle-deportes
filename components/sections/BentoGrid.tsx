'use client'

import { useState } from 'react'
import Image from 'next/image'
import ProductGalleryModal from '@/components/ui/ProductGalleryModal'
import { PRODUCTOS, type Galeria } from '@/lib/contenido'
import { elegirTipo } from '@/lib/elegirTipo'

export default function BentoGrid() {
  const [galeria, setGaleria] = useState<Galeria | null>(null)

  return (
    <section id="productos" className="productos">
      <div className="container">
        <h2>Nuestros productos</h2>
        <div className="productos__grid">
          {PRODUCTOS.map(p => (
            <article key={p.titulo} className="producto">
              <button type="button" className="producto__foto" aria-label={`Ampliar foto de ${p.titulo}`}
                onClick={() => setGaleria({ titulo: p.titulo, fotos: p.fotos })}>
                <Image src={p.fotos[0].src} alt={p.fotos[0].alt} fill sizes="(min-width: 60rem) 55vw, 100vw" />
              </button>
              <div className="producto__texto">
                <h3>{p.titulo}</h3>
                <p>{p.descripcion}</p>
                <p className="nota">{p.tela}</p>
                <a href="#cotizar" className="enlace" onClick={() => elegirTipo(p.tipo)}>{p.cotizar}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ProductGalleryModal data={galeria} onClose={() => setGaleria(null)} />
    </section>
  )
}
