import type { MetadataRoute } from 'next'
import { SITIO } from '@/lib/contenido'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITIO }]
}
