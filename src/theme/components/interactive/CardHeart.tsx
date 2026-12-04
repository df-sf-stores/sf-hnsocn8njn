'use client'

import { useStorefront, useWishlist } from '@dripfunnel/storefront-core/theme'
import { shop as styles } from '../styles/shop'

const heart = 'M12 20.6l-1.3-1.2C6 15.1 3 12.4 3 9.1 3 6.4 5.1 4.3 7.8 4.3c1.5 0 3 .7 4.2 1.9 1.2-1.2 2.7-1.9 4.2-1.9 2.7 0 4.8 2.1 4.8 4.8 0 3.3-3 6-7.7 10.3L12 20.6z'

/** The heart on a product card: pressed while the product is on the wishlist; signed out, core asks the shopper to sign in. */
export const CardHeart = ({ productId, name }: { productId: string; name: string }) => {
  const { t } = useStorefront()
  const wishlist = useWishlist()
  const on = wishlist.has(productId)
  return (
    <button type="button" className={on ? styles.heartOn : styles.heart} aria-pressed={on} aria-label={t('shop.wishlist.heart', { name })} disabled={wishlist.busy || wishlist.status === 'loading'} onClick={() => void wishlist.toggle(productId, null)}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path d={heart} fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
