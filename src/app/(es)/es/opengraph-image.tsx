import { es } from '@/content/es'
import { shareImage } from '@/content/share-image'

export const alt = es.meta.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return shareImage(es, size)
}
