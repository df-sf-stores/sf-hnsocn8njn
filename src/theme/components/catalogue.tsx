import { useListing, useStorefront, type Facet, type MenuItem, type ProductCard } from '@dripfunnel/storefront-core/theme'

/**
 * Everything the home page and the header know about the range comes from the store's own catalogue: the listing of every
 * product with its filters (Storefront › Filters). Nothing here names a brand, a price or a product.
 */

export type Brand = {
  id: string
  name: string
  /** The filtered listing when the brand's filter has products, else a search for its name (the filter isn't set on them yet). */
  href: string
  /** The products in the first page of the range whose name starts with the brand's. */
  products: ProductCard[]
  /** From the theme's words rather than the store's Brand filter: the store may not sell it yet. */
  extra: boolean
}

export type PriceBand = {
  id: string
  name: string
  href: string
  /** How many products fall in it, when the whole range is known; null when it isn't. */
  count: number | null
}

const brandFacet = /brand|make|manufacturer/i
const priceFacet = /price|budget/i

/** Currencies whose minor unit isn't a hundredth (ISO 4217), for the listing's `price=` range, which is in minor units. */
const zeroDecimals = new Set(['BIF', 'CLP', 'DJF', 'GNF', 'ISK', 'JPY', 'KMF', 'KRW', 'PYG', 'RWF', 'UGX', 'VND', 'VUV', 'XAF', 'XOF', 'XPF'])
const threeDecimals = new Set(['BHD', 'IQD', 'JOD', 'KWD', 'LYD', 'OMR', 'TND'])
const minorUnits = (currency: string) => (zeroDecimals.has(currency) ? 1 : threeDecimals.has(currency) ? 1000 : 100)

const facetNamed = (facets: readonly Facet[], pattern: RegExp) => facets.find((f) => pattern.test(f.name))

/** Whether a product's name starts with the brand's, as "OnePlus Nord" does with "OnePlus". */
export const madeBy = (productName: string, brand: string) => {
  const name = productName.trim().toLowerCase()
  const b = brand.trim().toLowerCase()
  return b !== '' && (name === b || name.startsWith(`${b} `))
}

/** The brand of the list a product's name starts with, longest first so "Redmi Note" isn't taken for a shorter name. */
export const brandOf = (productName: string, brands: readonly string[]) =>
  [...brands].sort((a, b) => b.length - a.length).find((b) => madeBy(productName, b)) ?? null

const searchHref = (words: string) => `/search/?q=${words.trim().replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/ +/g, '+')}`

const amountsIn = (text: string) =>
  [...text.matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(k|l|lakh|lac)?(?![\p{L}])/giu)].map((m) => {
    const value = Number((m[1] ?? '').replace(/,/g, ''))
    const unit = (m[2] ?? '').toLowerCase()
    return value * (unit === 'k' ? 1000 : unit === '' ? 1 : 100000)
  })

/** A price filter's ends in major units, read from the words the merchant gave it: "₹15,000–₹20,000", "Under ₹15k", "Above ₹30,000". */
export const bandEnds = (name: string): { min: number | null; max: number | null } | null => {
  const amounts = amountsIn(name).filter((n) => Number.isFinite(n) && n >= 0)
  if (amounts.length >= 2) return { min: Math.min(amounts[0] ?? 0, amounts[1] ?? 0), max: Math.max(amounts[0] ?? 0, amounts[1] ?? 0) }
  const only = amounts[0]
  if (only === undefined) return null
  if (/under|below|up\s?to|less|within|max|</i.test(name)) return { min: null, max: only }
  if (/above|over|more|plus|\+|from|min|>/i.test(name)) return { min: only, max: null }
  return null
}

/** A product's saving against its compare-at price, in whole percent; 0 without a real, higher compare-at price. */
export const percentOff = (p: Pick<ProductCard, 'price' | 'compareAt'>) => {
  if (!p.price || !p.compareAt || p.price.currency !== p.compareAt.currency) return 0
  const now = Number(p.price.amount)
  const was = Number(p.compareAt.amount)
  if (!(was > now) || !(now > 0)) return 0
  return Math.round((1 - now / was) * 100)
}

/**
 * The version a product card's picture shows, from its description in Storefront › Products: "vivo T5 in Wave Blue,
 * 128 GB storage, 4 GB RAM". Null when the description doesn't say.
 */
export const specsOf = (alt: string | null | undefined) => {
  if (!alt) return null
  const ram = /(\d+\s?(?:GB|TB|MB))\s+RAM/i.exec(alt)?.[1] ?? null
  const storage = /(\d+\s?(?:GB|TB))\s+(?:storage|ROM)/i.exec(alt)?.[1] ?? null
  const colour = /\bin\s+([^,]+?)\s*(?:,|$)/i.exec(alt)?.[1]?.trim() ?? null
  return ram || storage || colour ? { ram, storage, colour } : null
}

/** The extra brands the theme's words list ("Samsung, Apple, Mi"), for brands the store's Brand filter doesn't have yet. */
const namesIn = (list: string) =>
  list
    .split(',')
    .map((n) => n.trim())
    .filter((n) => n !== '')

/**
 * The store's whole range with its filters: brands and price bands for the home page and the header's Brands menu.
 * Brands are the words' extra brands the store's Brand filter doesn't already have, then the filter's own.
 */
export const useCatalogue = () => {
  const { store, t } = useStorefront()
  const listing = useListing({})
  const items = listing.items
  const complete = listing.status === 'ready' && !listing.hasMore
  const brandValues = facetNamed(listing.facets, brandFacet)?.values ?? []
  const fromFilter: Brand[] = brandValues
    .filter((v) => v.name.trim() !== '')
    .map((v) => ({
      id: v.id,
      name: v.name.trim(),
      href: v.count > 0 ? `/collections/all/?filter=${v.id}` : searchHref(v.name),
      products: items.filter((p) => madeBy(p.name, v.name)),
      extra: false,
    }))
  const known = new Set(fromFilter.map((b) => b.name.toLowerCase()))
  const extra: Brand[] = namesIn(t('common.brands.extra'))
    .filter((n) => !known.has(n.toLowerCase()))
    .map((n) => ({ id: `extra-${n.toLowerCase()}`, name: n, href: searchHref(n), products: items.filter((p) => madeBy(p.name, n)), extra: true }))
  // The words' brands lead the row; they join once the store's own are in, so the grid doesn't fill in two steps.
  const brands = listing.status === 'ready' ? [...extra, ...fromFilter] : fromFilter
  const minor = minorUnits(store.currency)
  const bands: PriceBand[] = (facetNamed(listing.facets, priceFacet)?.values ?? []).flatMap((v) => {
    const ends = bandEnds(v.name)
    if (!ends) return v.count > 0 ? [{ id: v.id, name: v.name, href: `/collections/all/?filter=${v.id}`, count: v.count }] : []
    const lo = ends.min === null ? null : Math.round(ends.min * minor)
    const hi = ends.max === null ? null : Math.round(ends.max * minor)
    const count = complete ? items.filter((p) => p.price && (lo === null || Number(p.price.amount) >= lo) && (hi === null || Number(p.price.amount) <= hi)).length : null
    // With the whole range known, a band with nothing in it would only lead to an empty page.
    if (count === 0) return []
    return [{ id: v.id, name: v.name, href: `/collections/all/?price=${lo ?? ''}-${hi ?? ''}-${store.currency}`, count }]
  })
  const brandMenu: MenuItem[] = brands.map((b) => ({ id: b.id, label: b.name, href: b.href, children: [] }))
  return { status: listing.status, items, brands, brandMenu, bands, complete }
}
