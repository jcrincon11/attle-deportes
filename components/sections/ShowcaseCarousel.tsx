'use client'

import { useState } from 'react'
import ProductGalleryModal from '@/components/ui/ProductGalleryModal'
import { CLIENTES, type Galeria } from '@/lib/contenido'

export default function ShowcaseCarousel() {
  const [galeria, setGaleria] = useState<Galeria | null>(null)

  return (
    <section id="clientes" className="clientes container">
      <div className="clientes__cabeza">
        <h2>Equipos que confían en nosotros</h2>
        <p className="lead">+500 equipos equipados en Colombia.</p>
      </div>
      <ul>
        {CLIENTES.map(({ titulo, detalle, categoria, fotos }) => (
          <li key={titulo}>
            <h3>{titulo}</h3>
            <p>{detalle}</p>
            <p>{categoria}</p>
            <button type="button" className="enlace" aria-label={`Ver foto de ${titulo}`}
              onClick={() => setGaleria({ titulo, fotos })}>
              {fotos.length > 1 ? 'Ver fotos' : 'Ver foto'}
            </button>
          </li>
        ))}
      </ul>
      <ProductGalleryModal data={galeria} onClose={() => setGaleria(null)} />
    </section>
  )
}
