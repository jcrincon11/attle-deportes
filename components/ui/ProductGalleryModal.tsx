'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { Galeria } from '@/lib/contenido'

/** Visor de fotos sobre <dialog>: el navegador resuelve foco, Escape y fondo inerte. */
export default function ProductGalleryModal({ data, onClose }: { data: Galeria | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (data) ref.current?.showModal()
  }, [data])

  return (
    <dialog ref={ref} className="visor" aria-label={data ? `Fotos de ${data.titulo}` : undefined} onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }}>
      {data && <Fotos key={data.titulo} data={data} onCerrar={() => ref.current?.close()} />}
    </dialog>
  )
}

function Fotos({ data, onCerrar }: { data: Galeria; onCerrar: () => void }) {
  const [actual, setActual] = useState(0)
  const total = data.fotos.length
  const mover = (n: number) => setActual(a => (a + n + total) % total)

  return (
    <div className="visor__caja" onKeyDown={e => {
      if (total < 2) return
      if (e.key === 'ArrowLeft') mover(-1)
      if (e.key === 'ArrowRight') mover(1)
    }}>
      <div className="visor__barra">
        <h2>{data.titulo}</h2>
        <button type="button" className="btn btn--claro" onClick={onCerrar}>Cerrar</button>
      </div>
      <div className="visor__foto">
        <Image src={data.fotos[actual].src} alt={data.fotos[actual].alt} fill sizes="100vw" />
      </div>
      {total > 1 && (
        <div className="visor__barra">
          <button type="button" className="btn btn--claro" onClick={() => mover(-1)}>Anterior</button>
          <span role="status">Foto {actual + 1} de {total}</span>
          <button type="button" className="btn btn--claro" onClick={() => mover(1)}>Siguiente</button>
        </div>
      )}
    </div>
  )
}
