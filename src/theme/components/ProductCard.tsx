import { Image, Link, Price, useStorefront, type ProductCard as Card } from '@dripfunnel/storefront-core/theme'
import { brandOf, percentOff, specsOf } from './catalogue'
import { CardHeart } from './interactive/CardHeart'
import { QuickAdd } from './interactive/QuickAdd'
import { shop as styles } from './styles/shop'

/**
 * A product in a grid or row: picture, brand, name (two lines at most), the version its picture shows, price against its
 * compare-at price with the saving, a wishlist heart and Add to cart. Every card is the same height in its row.
 * `brands`: the store's brand names, to show the one a product's name starts with.
 */
export const ProductCard = ({ product, brands = [] }: { product: Card; brands?: readonly string[] }) => {
  const { store, locale, t } = useStorefront()
  const off = percentOff(product)
  const brand = brandOf(product.name, brands)
  const specs = specsOf(product.photo?.alt)
  const memory = specs ? [specs.ram ? t('shop.card.ram', { size: specs.ram }) : null, specs.storage].filter(Boolean).join(' | ') : ''
  return (
    <article className={styles.card}>
      <div className={styles.cardPicture}>
        {product.photo ? <Image image={product.photo} alt={product.photo.alt ?? product.name} ratio={1} sizes="(min-width: 1280px) 240px, (min-width: 768px) 30vw, 48vw" className={styles.cardImage} /> : <span className={styles.noPicture}>{t('shop.card.noPicture')}</span>}
        <div className={styles.cardFlags}>
          {off > 0 ? <span className={styles.off}>{t('shop.card.off', { percent: off })}</span> : null}
          {product.badges[0] ? <span className={styles.badge}>{product.badges[0].label}</span> : null}
          {product.stock.inStock ? null : <span className={styles.soldOut}>{t('shop.card.soldOut')}</span>}
        </div>
        <div className={styles.cardHeart}>
          <CardHeart productId={product.id} name={product.name} />
        </div>
      </div>
      <div className={styles.cardBody}>
        {brand ? <p className={styles.cardBrand}>{brand}</p> : null}
        <h3 className={styles.cardName}>
          <Link href={product.href} className={styles.cardLink}>
            {product.name}
          </Link>
        </h3>
        <p className={styles.cardSpecs}>
          {memory}
          {memory && specs?.colour ? <span aria-hidden="true"> · </span> : null}
          {specs?.colour ?? null}
        </p>
        {product.price ? (
          <div className={styles.cardPrice}>
            <Price money={product.price} compareAt={product.compareAt} to={product.maxPrice} includesTax={store.pricesIncludeTax} locale={locale} t={t} className={styles.price} />
          </div>
        ) : null}
        <QuickAdd href={product.href} name={product.name} inStock={product.stock.inStock} className={styles.cardAdd} doneClassName={styles.cardAdded} />
      </div>
    </article>
  )
}

/** `placeholders`: that many cells shaped like the placeholder's, after the products, while more load. */
export const ProductGrid = ({ products, wide = false, placeholders = 0, brands }: { products: readonly Card[]; wide?: boolean; placeholders?: number; brands?: readonly string[] }) => (
  <ul className={wide ? styles.gridWide : styles.grid} aria-busy={placeholders > 0 || undefined}>
    {products.map((p) => (
      <li key={p.id} className={styles.cell}>
        <ProductCard product={p} brands={brands} />
      </li>
    ))}
    {[...Array(placeholders).keys()].map((i) => (
      <li key={i} className={styles.cell}>
        <CardSkeleton />
      </li>
    ))}
  </ul>
)

/** A card's shape while it loads, so nothing moves when the products arrive. */
export const CardSkeleton = () => (
  <div className={styles.skeletonCard}>
    <div className={styles.skeletonPicture} />
    <div className={styles.skeletonLine} />
    <div className={styles.skeletonLineShort} />
    <div className={styles.skeletonAdd} />
  </div>
)

/** The grid's shape while its products load, so nothing moves when they arrive. */
export const GridPlaceholder = ({ label, count, wide = false }: { label: string; count: number; wide?: boolean }) => (
  <ul className={wide ? styles.gridWide : styles.grid} aria-busy="true" aria-label={label}>
    {[...Array(count).keys()].map((i) => (
      <li key={i} className={styles.cell}>
        <CardSkeleton />
      </li>
    ))}
  </ul>
)
