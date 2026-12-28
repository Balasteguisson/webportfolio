import { en } from '@/content/en'
import { shareImage } from '@/content/share-image'

export const alt = en.meta.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return shareImage(en, size)
}
