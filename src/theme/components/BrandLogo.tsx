import { ThemeImage } from '@dripfunnel/storefront-core/theme'

/** A brand's name as a key: lower case, letters and digits only ("OnePlus" → "oneplus", "iQOO" → "iqoo"). */
const keyOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

const withLogo = new Set(['samsung', 'apple', 'mi', 'xiaomi', 'motorola', 'moto', 'oneplus', 'hmd', 'vivo', 'iqoo'])

/** Whether the theme has a logo for this brand. */
export const hasLogo = (name: string) => withLogo.has(keyOf(name))

/**
 * The brand's logo from src/theme/media/brand-*.webp, or null for a brand without one, which then shows its name alone.
 * A new brand's logo: add brand-<name>.webp there and a line here. Logos from Wikimedia Commons:
 * public domain, except OnePlus's mark (CC BY-SA 4.0, File:Logo_entreprise_OnePlus.png).
 */
export const BrandLogo = ({ name, className }: { name: string; className: string }) => {
  const alt = name
  switch (keyOf(name)) {
    case 'samsung':
      return <ThemeImage src="brand-samsung.webp" alt={alt} ratio={6.486} sizes="180px" className={className} />
    case 'apple':
      return <ThemeImage src="brand-apple.webp" alt={alt} ratio={0.812} sizes="60px" className={className} />
    case 'mi':
    case 'xiaomi':
      return <ThemeImage src="brand-mi.webp" alt={alt} ratio={1} sizes="70px" className={className} />
    case 'motorola':
    case 'moto':
      return <ThemeImage src="brand-motorola.webp" alt={alt} ratio={4.364} sizes="180px" className={className} />
    case 'oneplus':
      return <ThemeImage src="brand-oneplus.webp" alt={alt} ratio={1} sizes="70px" className={className} />
    case 'hmd':
      return <ThemeImage src="brand-hmd.webp" alt={alt} ratio={3.31} sizes="160px" className={className} />
    case 'vivo':
      return <ThemeImage src="brand-vivo.webp" alt={alt} ratio={3.81} sizes="160px" className={className} />
    case 'iqoo':
      return <ThemeImage src="brand-iqoo.webp" alt={alt} ratio={4.211} sizes="170px" className={className} />
    default:
      return null
  }
}
