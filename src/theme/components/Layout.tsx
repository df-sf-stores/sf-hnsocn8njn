import type { ReactNode } from 'react'
import { ConsentBanner, ConsentSettingsButton, Link, PoweredBy, PreviewBanner, SearchField, StoreLogo, ThemeImage, useCart, useCollections, useMenu, useOffers, useStorefront, useWishlist, type MenuItem } from '@dripfunnel/storefront-core/theme'
import { useCatalogue } from './catalogue'
import { Announcement, type Notice } from './interactive/Announcement'
import { FooterColumn } from './interactive/FooterColumn'
import { MobileDrawer } from './interactive/MobileDrawer'
import { NavItem } from './interactive/NavItem'
import { SearchToggle } from './interactive/SearchToggle'
import { StickyHeader } from './interactive/StickyHeader'
import { layout as styles } from './styles/layout'

const Icon = ({ children, className = styles.icon }: { children: ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

export const Layout = ({ children }: { children: ReactNode }) => {
  const { store, t, mode, poweredBy } = useStorefront()
  // `first: 20` matches the home page's request, so both share one answer.
  const { collections: fetched, status } = useCollections({ first: 20 })
  const collections = status === 'ready' ? fetched : []
  const own = useMenu()
  const { brandMenu } = useCatalogue()
  const { offers } = useOffers()
  const { count } = useCart()
  const { count: wished } = useWishlist()

  // The store's menu (Storefront › Menu), then any collection it leaves out, so every collection can be reached.
  const inMenu = new Set(own.items.map((i) => i.href))
  const extra = collections.filter((c) => !inMenu.has(c.href)).map((c): MenuItem => ({ id: c.id, label: c.name, href: c.href, children: [] }))
  const items = [...own.items, ...extra]
  const brands: MenuItem = { id: 'brands', label: t('common.nav.brands'), href: '/collections/all/', children: brandMenu }
  const desktop = items.length && brandMenu.length ? [items[0], brands, ...items.slice(1)].filter((i): i is MenuItem => i !== undefined) : brandMenu.length ? [brands] : items

  const notices: Notice[] = [
    ...offers.map((o) => ({ id: o.id, text: o.description ? `${o.name}: ${o.description}` : o.name, href: o.collections[0]?.href ?? o.products[0]?.href ?? null })),
    { id: 'one', text: t('common.announce.one'), href: null },
    { id: 'two', text: t('common.announce.two'), href: '/account/orders/' },
    { id: 'three', text: t('common.announce.three'), href: '/policies/returns/' },
  ]

  const whatsapp = store.social.find((s) => s.network === 'whatsapp')
  const place = [store.address?.city, store.address?.region].filter(Boolean).join(', ')
  return (
    <div className={styles.shell}>
      {mode === 'live' ? null : <PreviewBanner t={t} className={styles.preview} />}
      <Announcement notices={notices} label={t('common.announce.label')} />
      <StickyHeader>
        <div className={styles.bar}>
          <div className={styles.start}>
            <MobileDrawer
              items={items}
              brands={brandMenu}
              brandsLabel={t('common.nav.brands')}
              allBrands={{ id: 'all', label: t('common.nav.allPhones'), href: '/collections/all/' }}
              links={[
                { id: 'account', label: t('common.tools.account'), href: '/account/' },
                { id: 'wishlist', label: t('common.tools.wishlist'), href: '/account/wishlist/' },
                { id: 'orders', label: t('common.footer.orders'), href: '/account/orders/' },
                { id: 'about', label: t('common.nav.about'), href: '/about/' },
                { id: 'contact', label: t('common.nav.contact'), href: '/contact/' },
                { id: 'faq', label: t('common.footer.faq'), href: '/help/' },
              ]}
            />
          </div>
          <Link href="/" className={styles.brand}>
            <StoreLogo className={styles.logo} />
          </Link>
          <nav className={styles.nav} aria-label={t('common.nav.label')}>
            {desktop.map((item) => (
              <NavItem key={item.id} item={item} />
            ))}
          </nav>
          <SearchToggle>
            <SearchField label={t('common.tools.search')} placeholder={t('common.tools.searchPrompt')} button={t('common.tools.search')} value="" suggest={5} className={styles.search} />
          </SearchToggle>
          <div className={styles.tools}>
            <Link href="/account/" className={styles.toolWide}>
              <Icon>
                <circle cx="12" cy="8.5" r="3.8" />
                <path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" />
              </Icon>
              <span className={styles.hidden}>{t('common.tools.account')}</span>
            </Link>
            <Link href="/account/wishlist/" className={styles.toolWide}>
              <Icon>
                <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z" />
              </Icon>
              <span className={styles.hidden}>{wished > 0 ? t('common.tools.wishlistCount', { count: wished }) : t('common.tools.wishlist')}</span>
              {wished > 0 ? (
                <span className={styles.count} aria-hidden="true">
                  {wished}
                </span>
              ) : null}
            </Link>
            <Link href="/cart/" className={styles.tool}>
              <Icon>
                <path d="M3.5 4.5h2l2.2 10.2a1.5 1.5 0 001.5 1.2h7.9a1.5 1.5 0 001.5-1.1l1.6-6.3H6.6" />
                <circle cx="9.5" cy="19.5" r="1.3" />
                <circle cx="17" cy="19.5" r="1.3" />
              </Icon>
              <span className={styles.hidden}>{count > 0 ? t('common.tools.cartCount', { count }) : t('common.tools.cart')}</span>
              {count > 0 ? (
                <span className={styles.count} aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </StickyHeader>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.columns}>
            <div className={styles.about}>
              <p className={styles.footerBrand}>
                <StoreLogo className={styles.footerLogo} />
              </p>
              {store.tagline ? <p className={styles.note}>{store.tagline}</p> : null}
              <p className={styles.note}>{store.description || t('common.footer.note')}</p>
            </div>
            <FooterColumn id="shop" title={t('common.footer.shop')}>
              <Link href="/collections/all/" className={styles.footerLink}>
                {t('common.footer.all')}
              </Link>
              {items.map((item) => (
                <Link key={item.id} href={item.href} className={styles.footerLink}>
                  {item.label}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn id="help" title={t('common.footer.help')}>
              <Link href="/account/orders/" className={styles.footerLink}>
                {t('common.footer.track')}
              </Link>
              <Link href="/policies/shipping/" className={styles.footerLink}>
                {t('common.footer.shipping')}
              </Link>
              <Link href="/policies/returns/" className={styles.footerLink}>
                {t('common.footer.returns')}
              </Link>
              <Link href="/help/" className={styles.footerLink}>
                {t('common.footer.faq')}
              </Link>
              <Link href="/about/" className={styles.footerLink}>
                {t('common.nav.about')}
              </Link>
            </FooterColumn>
            <FooterColumn id="legal" title={t('common.footer.legal')}>
              <Link href="/policies/terms/" className={styles.footerLink}>
                {t('common.footer.terms')}
              </Link>
              <Link href="/policies/privacy/" className={styles.footerLink}>
                {t('common.footer.privacy')}
              </Link>
              <Link href="/policies/legal/" className={styles.footerLink}>
                {t('common.footer.notice')}
              </Link>
            </FooterColumn>
            <FooterColumn id="contact" title={t('common.footer.contact')}>
              {store.contactPhone ? (
                <p className={styles.contact}>
                  <Icon className={styles.contactIcon}>
                    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 006.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 01-1.6 1.5A15.5 15.5 0 013.5 5.6 1.5 1.5 0 015 4z" />
                  </Icon>
                  {store.contactPhone}
                </p>
              ) : null}
              {store.contactEmail ? (
                <p className={styles.contact}>
                  <Icon className={styles.contactIcon}>
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="M4 7l8 6 8-6" />
                  </Icon>
                  {store.contactEmail}
                </p>
              ) : null}
              {place ? (
                <p className={styles.contact}>
                  <Icon className={styles.contactIcon}>
                    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
                    <circle cx="12" cy="10" r="2.3" />
                  </Icon>
                  {place}
                </p>
              ) : null}
              <Link href="/contact/" className={styles.footerLink}>
                {t('common.footer.write')}
              </Link>
              {store.social.length ? (
                <div className={styles.social}>
                  {store.social.map((s) => (
                    <Link key={s.network} href={s.url} className={styles.socialLink}>
                      {s.network}
                    </Link>
                  ))}
                </div>
              ) : null}
            </FooterColumn>
          </div>
          <div className={styles.pay}>
            <p className={styles.payLabel}>
              <Icon className={styles.payIcon}>
                <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
                <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
              </Icon>
              {t('common.footer.payments')}
            </p>
            <ul className={styles.payList}>
              <li className={styles.payChip}>
                <Icon className={styles.payIcon}>
                  <rect x="3" y="6" width="18" height="12" rx="2" />
                  <path d="M3 10h18M7 14.5h3" />
                </Icon>
                {t('common.footer.payCards')}
              </li>
              <li className={styles.payChip}>
                <Icon className={styles.payIcon}>
                  <rect x="7" y="3" width="10" height="18" rx="2" />
                  <path d="M10.5 17.5h3" />
                </Icon>
                {t('common.footer.payUpi')}
              </li>
              <li className={styles.payChip}>
                <Icon className={styles.payIcon}>
                  <path d="M4 10l8-5 8 5M5.5 10v7M9.5 10v7M14.5 10v7M18.5 10v7M4 19.5h16" />
                </Icon>
                {t('common.footer.payBank')}
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.baseBar}>
          <div className={styles.baseInner}>
            <p className={styles.copyright}>{t('common.footer.rights', { store: store.name })}</p>
            <div className={styles.baseTools}>
              <ConsentSettingsButton t={t} className={styles.cookies} />
              <PoweredBy brand={poweredBy} t={t} className={styles.partner} />
              <span className={styles.divider} aria-hidden="true" />
              <span className={styles.poweredGroup}>
                <span className={styles.powered}>{t('common.footer.poweredBy')}</span>
                <Link href={t('common.footer.poweredUrl')} className={styles.brandLink}>
                  <ThemeImage src="dripfunnel-white-logo.png" alt={t('common.footer.poweredAlt')} ratio={2077 / 369} className={styles.brandLogo} />
                </Link>
              </span>
            </div>
          </div>
          {/* The hero's phone photos and the OnePlus logo are licensed CC BY / CC BY-SA, which ask for this credit. */}
          <p className={styles.credits}>{t('common.footer.credits')}</p>
        </div>
      </footer>
      {whatsapp ? (
        <Link href={whatsapp.url} className={styles.whatsapp}>
          <svg className={styles.whatsappIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm4.4 12.4c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1a13 13 0 01-1.4-.5 10.6 10.6 0 01-4-3.6 4.6 4.6 0 01-1-2.4c0-1.2.6-1.7.8-2 .2-.2.5-.3.6-.3h.5c.1 0 .4 0 .6.4l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.7-.1 1.3z" />
          </svg>
          <span className={styles.hidden}>{t('common.footer.whatsapp')}</span>
        </Link>
      ) : null}
      <ConsentBanner t={t} className={styles.consent} />
    </div>
  )
}
