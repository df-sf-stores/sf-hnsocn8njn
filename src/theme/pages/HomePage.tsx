import type { ReactNode } from 'react'
import { Image, Link, Price, ThemeImage, useCollections, useHead, useProducts, useStorefront, type ProductCard as Card } from '@dripfunnel/storefront-core/theme'
import { percentOff, specsOf, useCatalogue, type Brand, type PriceBand } from '../components/catalogue'
import { BrandLogo, hasLogo } from '../components/BrandLogo'
import { Carousel } from '../components/interactive/Carousel'
import { HeroSlider, type Slide } from '../components/interactive/HeroSlider'
import { QuickAdd } from '../components/interactive/QuickAdd'
import { Layout } from '../components/Layout'
import { CardSkeleton, ProductCard, ProductGrid } from '../components/ProductCard'
import { hero } from '../components/styles/hero'
import { home as styles } from '../components/styles/home'

const Arrow = ({ className = styles.arrow }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 12h14 M13 6l6 6-6 6" />
  </svg>
)

const Heading = ({ id, eyebrow, title, sub }: { id: string; eyebrow?: string; title: string; sub?: string }) => (
  <div className={styles.headCopy}>
    {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
    <h2 id={id} className={styles.heading}>
      {title}
    </h2>
    {sub ? <p className={styles.sub}>{sub}</p> : null}
  </div>
)

/** One banner's words and buttons; the pictures are written out beside each, as core's ThemeImage needs. */
const SlideCopy = ({ tone, heading, eyebrow, title, lead, primary, secondary }: { tone: 'dark' | 'light'; heading: 'h1' | 'h2'; eyebrow: string; title: string; lead: string; primary: { label: string; href: string }; secondary: { label: string; href: string } }) => {
  const dark = tone === 'dark'
  return (
    <div className={dark ? hero.copyDark : hero.copyLight}>
      <p className={dark ? hero.eyebrowDark : hero.eyebrowLight}>{eyebrow}</p>
      {heading === 'h1' ? <h1 className={hero.title}>{title}</h1> : <h2 className={hero.title}>{title}</h2>}
      <p className={dark ? hero.leadDark : hero.leadLight}>{lead}</p>
      <div className={hero.actions}>
        <Link href={primary.href} className={dark ? hero.primaryDark : hero.primaryLight}>
          {primary.label} <Arrow className={hero.arrow} />
        </Link>
        <Link href={secondary.href} className={dark ? hero.secondaryDark : hero.secondaryLight}>
          {secondary.label}
        </Link>
      </div>
    </div>
  )
}

const PromiseItem = ({ icon, title, body, href }: { icon: ReactNode; title: string; body: string; href?: string }) => {
  const inner = (
    <>
      <span className={styles.promiseIcon}>
        <svg className={styles.promiseSvg} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {icon}
        </svg>
      </span>
      <span className={styles.promiseText}>
        <span className={styles.promiseTitle}>{title}</span>
        <span className={styles.promiseBody}>{body}</span>
      </span>
    </>
  )
  return (
    <li className={styles.promise}>
      {href ? (
        <Link href={href} className={styles.promiseLink}>
          {inner}
        </Link>
      ) : (
        inner
      )}
    </li>
  )
}

/** A brand's card: its logo on white (else a phone of the brand, else its initial), its name, and where it leads. */
const BrandTile = ({ brand }: { brand: Brand }) => {
  const { t } = useStorefront()
  const photo = brand.products.find((p) => p.photo)?.photo ?? null
  return (
    <li className={styles.brandCell}>
      <Link href={brand.href} className={styles.brand}>
        <span className={styles.brandPicture}>
          {hasLogo(brand.name) ? (
            <BrandLogo name={brand.name} className={styles.brandLogo} />
          ) : photo ? (
            <Image image={photo} alt="" ratio={0.75} sizes="160px" className={styles.brandImage} />
          ) : (
            <span className={styles.brandMonogram}>{brand.name.slice(0, 1).toUpperCase()}</span>
          )}
        </span>
        <span className={styles.brandFoot}>
          <span className={styles.brandName}>{brand.name}</span>
          <span className={styles.brandGo} aria-hidden="true">
            <Arrow />
          </span>
        </span>
        <span className="sr-only">{t('home.brands.shop', { name: brand.name })}</span>
      </Link>
    </li>
  )
}

const bandStyles = [styles.band1, styles.band2, styles.band3, styles.band4]

const BandTile = ({ band, index }: { band: PriceBand; index: number }) => {
  const { t } = useStorefront()
  return (
    <li>
      <Link href={band.href} className={bandStyles[index % bandStyles.length] ?? styles.band1}>
        <span className={styles.bandLabel}>{t('home.budget.label')}</span>
        <span className={styles.bandName}>{band.name}</span>
        <span className={styles.bandFoot}>
          {band.count !== null ? t('home.budget.count', { count: band.count }) : t('home.budget.shop')}
          <span className={styles.bandGo} aria-hidden="true">
            <Arrow />
          </span>
        </span>
      </Link>
    </li>
  )
}

const Spotlight = ({ product }: { product: Card }) => {
  const { store, locale, t } = useStorefront()
  const off = percentOff(product)
  const specs = specsOf(product.photo?.alt)
  const chips = [specs?.ram ? t('shop.card.ram', { size: specs.ram }) : null, specs?.storage ?? null, specs?.colour ?? null].filter((c): c is string => Boolean(c))
  return (
    <section className={styles.section} aria-labelledby="home-spotlight">
      <div className={styles.spotlight}>
        <div className={styles.spotlightStage}>
          <div className={styles.spotlightFrame}>{product.photo ? <Image image={product.photo} alt={product.photo.alt ?? product.name} ratio={1} sizes="(min-width: 768px) 380px, 80vw" className={styles.spotlightImage} /> : null}</div>
          {off > 0 ? (
            <span className={styles.spotlightOff}>
              {t('home.spotlight.percent', { percent: off })}
              <span className={styles.spotlightOffWord}>{t('home.spotlight.offWord')}</span>
            </span>
          ) : null}
        </div>
        <div className={styles.spotlightCopy}>
          <p className={styles.eyebrow}>{off > 0 ? t('home.spotlight.eyebrowSaving') : t('home.spotlight.eyebrow')}</p>
          <h2 id="home-spotlight" className={styles.spotlightName}>
            {product.name}
          </h2>
          {chips.length ? (
            <ul className={styles.spotlightSpecs} aria-label={t('home.spotlight.specs')}>
              {chips.map((c) => (
                <li key={c} className={styles.spotlightSpec}>
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
          {product.price ? <Price money={product.price} compareAt={product.compareAt} to={product.maxPrice} includesTax={store.pricesIncludeTax} locale={locale} t={t} className={styles.spotlightPrice} /> : null}
          <div className={styles.spotlightActions}>
            <QuickAdd href={product.href} name={product.name} buy inStock={product.stock.inStock} className={styles.spotlightBuy} doneClassName={styles.spotlightBought} />
            <Link href={product.href} className={styles.spotlightView}>
              {t('home.spotlight.view')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export const HomePage = () => {
  const { store, t } = useStorefront()
  // `first: 20` matches the header's request, so both share one answer.
  const { collections, status } = useCollections({ first: 20 })
  const catalogue = useCatalogue()
  const newest = useProducts({ sort: 'newest', first: 12 })
  const brandNames = catalogue.brands.map((b) => b.name)
  const loading = catalogue.status === 'loading' || catalogue.status === 'idle'

  // The phone with the biggest real saving, else the first in the range.
  const spotlit = [...catalogue.items].sort((a, b) => percentOff(b) - percentOff(a))[0] ?? null
  // A row for each brand with a few phones, so the page doesn't repeat itself on a small range.
  const brandRows = catalogue.brands.filter((b) => b.products.length >= 2).slice(0, 2)
  // Only brands the store's filter has: the hero and the search description name what's actually on sale.
  const brandList = catalogue.brands
    .filter((b) => !b.extra)
    .slice(0, 5)
    .map((b) => b.name)
    .join(', ')

  // The store's own SEO (Settings › SEO) wins; without it, a description built from the range.
  useHead({
    title: store.seo?.title ? undefined : t('home.meta.title', { store: store.name }),
    description: store.seo?.description ? undefined : brandList ? t('home.meta.descriptionBrands', { store: store.name, brands: brandList }) : t('home.meta.description', { store: store.name }),
  })

  const slides: Slide[] = [
    {
      id: 'newest',
      label: t('home.hero.slide', { n: 1, count: 3 }),
      content: (
        <>
          <div className={hero.media}>
            <ThemeImage src="hero-1-mobile.webp" alt={t('home.hero.one.alt')} ratio={0.8} sizes="100vw" className={hero.imageMobile} />
            <ThemeImage src="hero-1-desktop.webp" alt={t('home.hero.one.alt')} ratio={3.2} sizes="100vw" className={hero.imageDesktop} />
          </div>
          <SlideCopy tone="dark" heading="h1" eyebrow={t('home.hero.one.eyebrow')} title={t('home.hero.one.title')} lead={store.description || t('home.hero.one.lead')} primary={{ label: t('home.hero.one.action'), href: '/collections/all/?sort=newest' }} secondary={{ label: t('home.hero.all'), href: '/collections/all/' }} />
        </>
      ),
    },
    {
      id: 'brands',
      label: t('home.hero.slide', { n: 2, count: 3 }),
      content: (
        <>
          <div className={hero.media}>
            <ThemeImage src="hero-2-mobile.webp" alt={t('home.hero.two.alt')} ratio={0.8} sizes="100vw" className={hero.imageMobile} />
            <ThemeImage src="hero-2-desktop.webp" alt={t('home.hero.two.alt')} ratio={3.2} sizes="100vw" className={hero.imageDesktop} />
          </div>
          <SlideCopy tone="light" heading="h2" eyebrow={t('home.hero.two.eyebrow')} title={t('home.hero.two.title')} lead={brandList ? t('home.hero.two.leadBrands', { brands: brandList }) : t('home.hero.two.lead')} primary={{ label: t('home.hero.two.action'), href: '/collections/all/' }} secondary={{ label: t('home.hero.two.secondary'), href: '/collections/all/?sort=name' }} />
        </>
      ),
    },
    {
      id: 'budget',
      label: t('home.hero.slide', { n: 3, count: 3 }),
      content: (
        <>
          <div className={hero.media}>
            <ThemeImage src="hero-3-mobile.webp" alt={t('home.hero.three.alt')} ratio={0.8} sizes="100vw" className={hero.imageMobile} />
            <ThemeImage src="hero-3-desktop.webp" alt={t('home.hero.three.alt')} ratio={3.2} sizes="100vw" className={hero.imageDesktop} />
          </div>
          <SlideCopy tone="dark" heading="h2" eyebrow={t('home.hero.three.eyebrow')} title={t('home.hero.three.title')} lead={t('home.hero.three.lead')} primary={{ label: t('home.hero.three.action'), href: '/collections/all/?sort=price-low' }} secondary={{ label: t('home.hero.all'), href: '/collections/all/' }} />
        </>
      ),
    },
  ]

  return (
    <Layout>
      <div className={hero.wrap}>
        <HeroSlider
          slides={slides}
          labels={{
            region: t('home.hero.region'),
            previous: t('home.hero.previous'),
            next: t('home.hero.next'),
            pause: t('home.hero.pause'),
            play: t('home.hero.play'),
            goTo: slides.map((_, i) => t('home.hero.goTo', { n: i + 1 })),
          }}
        />
        <p className={hero.credit}>{t('home.hero.credit')}</p>
      </div>

      {loading || catalogue.brands.length ? (
        <section id="brands" className={styles.section} aria-labelledby="home-brands">
          <div className={styles.head}>
            <Heading id="home-brands" eyebrow={t('home.brands.eyebrow')} title={t('home.brands.title')} />
            <Link href="/collections/all/" className={styles.viewAll}>
              {t('home.brands.all')} <Arrow />
            </Link>
          </div>
          <ul className={styles.brands} aria-busy={loading || undefined}>
            {loading
              ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <li key={i} className={styles.brandCell}>
                    <div className={styles.brandSkeleton} />
                  </li>
                ))
              : catalogue.brands.map((b) => <BrandTile key={b.id} brand={b} />)}
          </ul>
        </section>
      ) : null}

      {status === 'loading' || collections.length ? (
        <section className={styles.section} aria-labelledby="home-categories">
          <div className={styles.head}>
            <Heading id="home-categories" eyebrow={t('home.categories.eyebrow')} title={t('home.categories.title')} />
          </div>
          <ul className={styles.categories} aria-busy={status === 'loading' || undefined}>
            {status === 'loading'
              ? [0, 1, 2, 3].map((i) => (
                  <li key={i}>
                    <div className={styles.categorySkeleton} />
                  </li>
                ))
              : collections.map((c) => (
                  <li key={c.id}>
                    <Link href={c.href} className={styles.category}>
                      <span className={styles.categoryPicture}>{c.image ? <Image image={c.image} alt="" ratio={1} sizes="(min-width: 1024px) 25vw, 50vw" className={styles.categoryImage} /> : null}</span>
                      <span className={styles.categoryFoot}>
                        <span className={styles.categoryName}>{c.name}</span>
                        <span className={styles.brandGo} aria-hidden="true">
                          <Arrow />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
          </ul>
        </section>
      ) : null}

      {loading ? (
        <div className={styles.section} aria-busy="true">
          <div className={styles.spotlightSkeleton} />
        </div>
      ) : spotlit ? (
        <Spotlight product={spotlit} />
      ) : null}

      {newest.status === 'loading' || newest.products.length ? (
        <section className={styles.section} aria-labelledby="home-newest">
          <Carousel head={<Heading id="home-newest" eyebrow={t('home.newest.eyebrow')} title={t('home.newest.title')} />} label={t('home.newest.title')} previous={t('home.newest.previous')} next={t('home.newest.next')}>
            {newest.status === 'loading'
              ? [0, 1, 2, 3, 4].map((i) => (
                  <li key={i} className={styles.slide}>
                    <CardSkeleton />
                  </li>
                ))
              : newest.products.map((p) => (
                  <li key={p.id} className={styles.slide}>
                    <ProductCard product={p} brands={brandNames} />
                  </li>
                ))}
          </Carousel>
          <Link href="/collections/all/?sort=newest" className={styles.viewAll}>
            {t('home.newest.all')} <Arrow />
          </Link>
        </section>
      ) : null}

      {catalogue.bands.length ? (
        <section className={styles.section} aria-labelledby="home-budget">
          <div className={styles.head}>
            <Heading id="home-budget" eyebrow={t('home.budget.eyebrow')} title={t('home.budget.title')} />
          </div>
          <ul className={styles.bands}>
            {catalogue.bands.map((b, i) => (
              <BandTile key={b.id} band={b} index={i} />
            ))}
          </ul>
        </section>
      ) : null}

      <section className={styles.section} aria-labelledby="home-promises">
        <h2 id="home-promises" className="sr-only">
          {t('home.promises.label', { store: store.name })}
        </h2>
        <ul className={styles.promises}>
          <PromiseItem
            title={t('home.promises.secure.title')}
            body={t('home.promises.secure.body')}
            icon={
              <>
                <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
                <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
              </>
            }
          />
          <PromiseItem
            href="/policies/returns/"
            title={t('home.promises.returns.title')}
            body={t('home.promises.returns.body')}
            icon={
              <>
                <path d="M4 9h11a5 5 0 010 10h-3" />
                <path d="M8 5L4 9l4 4" />
              </>
            }
          />
          <PromiseItem
            href="/policies/shipping/"
            title={t('home.promises.delivery.title')}
            body={t('home.promises.delivery.body')}
            icon={
              <>
                <path d="M3 7h11v9H3z" />
                <path d="M14 10h4l3 3v3h-7" />
                <circle cx="7" cy="17.5" r="1.8" />
                <circle cx="17" cy="17.5" r="1.8" />
              </>
            }
          />
          <PromiseItem
            href="/about/"
            title={t('home.promises.genuine.title')}
            body={t('home.promises.genuine.body')}
            icon={
              <>
                <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
                <path d="M9 12l2 2 4-4" />
              </>
            }
          />
          <PromiseItem
            href="/contact/"
            title={t('home.promises.help.title')}
            body={t('home.promises.help.body')}
            icon={
              <>
                <path d="M4 12a8 8 0 0116 0v4a2 2 0 01-2 2h-1v-6h3" />
                <path d="M4 12v4a2 2 0 002 2h1v-6H4" />
              </>
            }
          />
        </ul>
      </section>

      {brandRows.map((b) => (
        <section key={b.id} className={styles.section} aria-labelledby={`home-brand-${b.id}`}>
          <div className={styles.head}>
            <Heading id={`home-brand-${b.id}`} eyebrow={t('home.brandRow.eyebrow')} title={t('home.brandRow.title', { name: b.name })} />
            <Link href={b.href} className={styles.viewAll}>
              {t('home.brandRow.all', { name: b.name })} <Arrow />
            </Link>
          </div>
          <ProductGrid products={b.products.slice(0, 5)} brands={brandNames} wide />
        </section>
      ))}

      <section className={styles.section} aria-labelledby="home-signup">
        <div className={styles.signup}>
          <div className={styles.signupCopy}>
            <p className={styles.signupEyebrow}>{t('home.signup.eyebrow')}</p>
            <h2 id="home-signup" className={styles.signupTitle}>
              {t('home.signup.title')}
            </h2>
            <p className={styles.signupBody}>{t('home.signup.body')}</p>
          </div>
          <div className={styles.signupActions}>
            <Link href="/register/" className={styles.signupPrimary}>
              {t('home.signup.action')} <Arrow />
            </Link>
            <Link href="/sign-in/" className={styles.signupSecondary}>
              {t('home.signup.signIn')}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
