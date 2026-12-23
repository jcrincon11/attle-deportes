'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ENLACES } from '@/lib/contenido'

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!abierto) return
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAbierto(false)
      boton.current?.focus()
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [abierto])

  return (
    <header className="nav">
      <div className="container nav__barra">
        <a href="#inicio" className="nav__logo" onClick={() => setAbierto(false)}>
          <Image src="/images/logo-attle.png" alt="Attle Deportes, inicio" width={520} height={520} sizes="120px" loading="eager" />
        </a>
        <nav id="menu" className={abierto ? 'nav__menu is-abierto' : 'nav__menu'} aria-label="Principal">
          {ENLACES.map(({ texto, href }) => (
            <a key={href} href={href} onClick={() => setAbierto(false)}>{texto}</a>
          ))}
        </nav>
        <a href="#cotizar" className="btn btn--primary nav__cotizar" onClick={() => setAbierto(false)}>Cotizar</a>
        <button ref={boton} type="button" className="nav__boton" aria-expanded={abierto} aria-controls="menu"
          onClick={() => setAbierto(a => !a)}>
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
      </div>
    </header>
  )
}
