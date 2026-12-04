'use client'

import { useState } from 'react'
import { navigate, useCart, useStorefront } from '@dripfunnel/storefront-core/theme'

// Only what deciding needs: a product with one version on sale and nothing to ask is added straight from its card.
const versionsQuery = 'query QuickAdd($slug: String!) { product(slug: $slug) { versions { id inStock available } questions { id } } }'

type Answer = {
  product: {
    versions: { id: string; inStock: boolean | null; available: number | null }[] | null
    questions: { id: string }[] | null
  } | null
}

/** The one version to add, or null when the shopper has to choose on the product's page. */
const onlyVersion = (answer: Answer): string | null => {
  const product = answer.product
  if (!product || (product.questions?.length ?? 0) > 0) return null
  const versions = product.versions ?? []
  const only = versions.length === 1 ? versions[0] : undefined
  return only && only.inStock !== false && only.available !== 0 && typeof only.id === 'string' ? only.id : null
}

const slugOf = (href: string) => href.split('/').filter(Boolean).pop() ?? ''

/**
 * A card's Add to cart (or the spotlight's Buy now): one version and no questions, and it goes straight into the cart
 * (or to checkout); otherwise it opens the product to choose its colour, storage and the rest.
 */
export const QuickAdd = ({ href, name, buy = false, inStock, className, doneClassName }: { href: string; name: string; buy?: boolean; inStock: boolean; className: string; doneClassName: string }) => {
  const { client, t } = useStorefront()
  const cart = useCart()
  const [state, setState] = useState<'idle' | 'busy' | 'added' | 'failed'>('idle')
  const press = async () => {
    if (state === 'busy') return
    setState('busy')
    try {
      const versionId = onlyVersion(await client.request<Answer>(versionsQuery, { slug: slugOf(href) }))
      if (!versionId) {
        setState('idle')
        navigate(href)
        return
      }
      const worked = buy ? await cart.buyNow(versionId) : await cart.add(versionId)
      setState(worked ? 'added' : 'failed')
      if (worked && !buy) setTimeout(() => setState((s) => (s === 'added' ? 'idle' : s)), 2400)
    } catch {
      setState('failed')
    }
  }
  if (!inStock)
    return (
      <button type="button" className={className} disabled>
        {t('shop.card.soldOut')}
      </button>
    )
  return (
    <>
      <button type="button" className={state === 'added' ? doneClassName : className} aria-busy={state === 'busy' || undefined} aria-label={buy ? t('home.card.buyNamed', { name }) : t('home.card.addNamed', { name })} onClick={() => void press()}>
        {state === 'busy' ? t('home.card.adding') : state === 'added' ? t('home.card.added') : state === 'failed' ? t('home.card.retry') : buy ? t('home.card.buy') : t('home.card.add')}
      </button>
      {state === 'failed' ? (
        <span role="status" className="sr-only">
          {t('home.card.failed')}
        </span>
      ) : null}
    </>
  )
}
