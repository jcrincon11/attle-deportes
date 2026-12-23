import type { Tipo } from './cotizacion'

export const SITIO = 'https://attle-int-sas.netlify.app'
export const WHATSAPP = 'https://wa.me/573178888966'

export interface Foto { src: string; alt: string }
export interface Galeria { titulo: string; fotos: Foto[] }

const F = '/images/showcase'
const EQUIDAD: Foto = { src: `${F}/img1.jpg`, alt: 'Jugador de La Equidad conduce el balón con uniforme verde Attle' }
const BOGOTA: Foto = { src: `${F}/img2.jpg`, alt: 'Jugadores de Bogotá se abrazan con uniforme rojo y amarillo Attle' }
const CHAQUETAS: Foto = { src: `${F}/img4.jpg`, alt: 'Personas de espaldas con chaquetas negras Attle marcadas Bogotá' }
const SALA: Foto = { src: `${F}/img5.jpg`, alt: 'Jugadora de fútbol sala controla el balón con uniforme rojo Attle' }

export const FOTO_HERO = EQUIDAD

/** Para ampliar una galería, agrega fotos reales a `fotos`: el visor muestra los controles solo. */
export const PRODUCTOS: { titulo: string; tipo: Tipo; cotizar: string; descripcion: string; tela: string; fotos: Foto[] }[] = [
  {
    titulo: 'Fútbol',
    tipo: 'Fútbol',
    cotizar: 'Cotizar fútbol',
    descripcion: 'Uniformes técnicos de alto rendimiento para cancha y sala. Telas transpirables y sublimación total.',
    tela: 'Transpirabilidad 95%, secado rápido, anti UV',
    fotos: [SALA],
  },
  {
    titulo: 'Escuelas de formación',
    tipo: 'Escuela de formación',
    cotizar: 'Cotizar escuela',
    descripcion: 'Durabilidad extrema para el entrenamiento diario de las promesas del fútbol.',
    tela: 'Extra durabilidad, lavado industrial, anti desgarro',
    fotos: [BOGOTA],
  },
  {
    titulo: 'Dotación',
    tipo: 'Dotación',
    cotizar: 'Cotizar dotación',
    descripcion: 'Uniformes corporativos y empresariales. Imagen institucional con calidad textil garantizada.',
    tela: 'Resistencia industrial, anti manchas, lavado a 60°',
    fotos: [CHAQUETAS],
  },
]

export const CLIENTES: { titulo: string; detalle: string; categoria: string; fotos: Foto[] }[] = [
  { titulo: 'Clubes FPC', detalle: 'Liga BetPlay, 2024 a 2025', categoria: 'Fútbol', fotos: [EQUIDAD] },
  { titulo: 'Selección Bogotá', detalle: 'Sub-20, Torneo Nacional', categoria: 'Fútbol', fotos: [BOGOTA] },
  { titulo: 'Dotación corporativa', detalle: 'Empresarial, línea premium', categoria: 'Dotación', fotos: [CHAQUETAS] },
  { titulo: 'Liga de Fútbol Sala', detalle: 'Nacional, amateur y profesional', categoria: 'Fútbol sala', fotos: [SALA] },
]

export const CIFRAS = [
  { valor: '10+', texto: 'años de experiencia' },
  { valor: '5K+', texto: 'uniformes entregados' },
  { valor: '98%', texto: 'satisfacción' },
  { valor: '100%', texto: 'colombiano' },
]

export const PASOS = [
  { titulo: 'Diseño', texto: 'Bocetos, paletas de color y detalles técnicos con nuestro equipo creativo, hasta que sea perfecto.' },
  { titulo: 'Fabricación', texto: 'Producción en planta propia en Colombia, con control de calidad en cada etapa.' },
  { titulo: 'Entrega', texto: 'Despacho a todo el país con seguimiento en tiempo real.' },
]

export const CONTACTO = {
  empresa: 'Attle International Group',
  sede: 'Sede Fontibón, fábrica y tienda principal',
  calle: 'Cra. 97B # 20B-10, Fontibón',
  ciudad: 'Bogotá D.C., Colombia',
  horario: ['Lunes a viernes, 8:00 a.m. a 6:00 p.m.', 'Sábado, 8:00 a.m. a 2:00 p.m.'],
  mapa: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Cra. 97B # 20B-10, Fontibón, Bogotá')}`,
  email: 'ventas@attle.com.co',
  telefonos: [
    { numero: '(601) 656 3535', href: 'tel:+576016563535' },
    { numero: '+57 317 888 8966', href: 'tel:+573178888966' },
    { numero: '+57 314 203 5779', href: 'tel:+573142035779' },
  ],
  redes: [
    { nombre: 'Instagram', href: 'https://www.instagram.com/attleofficial' },
    { nombre: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100057273654061' },
    { nombre: 'WhatsApp', href: WHATSAPP },
  ],
}

export const ENLACES = [
  { texto: 'Productos', href: '#productos' },
  { texto: 'Proceso', href: '#proceso' },
  { texto: 'Clientes', href: '#clientes' },
  { texto: 'Contacto', href: '#contacto' },
]
