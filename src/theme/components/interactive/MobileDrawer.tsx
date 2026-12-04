'use client'

import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useStorefront, type MenuItem } from '@dripfunnel/storefront-core/theme'
import { layout as styles } from '../styles/layout'

type Item = { id: string; label: string; href: string }

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={open ? styles.drawerChevronOpen : styles.drawerChevron} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 9l6 6 6-6" />
  </svg>
)

/**
 * The phone and tablet menu: a button that slides a panel in from the left, over a dimmed page. The shop's menu, a Brands
 * list that opens in place, then the account's and the help pages' links. Escape, the dimmed page or a link closes it.
 */
export const MobileDrawer = ({ items, brands, brandsLabel, allBrands, links }: { items: readonly MenuItem[]; brands: readonly MenuItem[]; brandsLabel: string; allBrands: Item; links: readonly Item[] }) => {
  const { t } = useStorefront()
  const [open, setOpen] = useState(false)
  const [brandsOpen, setBrandsOpen] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const { path } = useLocation()

  // A link followed: the drawer has done its job.
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (open) close.current?.focus()
  }, [open])

  const shut = () => {
    setOpen(false)
    toggle.current?.focus()
  }

  return (
    <>
      <button ref={toggle} type="button" className={styles.drawerToggle} aria-expanded={open} aria-controls="site-drawer" onClick={() => setOpen(true)}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className={styles.hidden}>{t('common.nav.menu')}</span>
      </button>
      <div className={open ? styles.scrimOn : styles.scrim} aria-hidden="true" onClick={shut} />
      <div
        id="site-drawer"
        className={open ? styles.drawerOn : styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label={t('common.nav.menu')}
        inert={!open}
        onKeyDown={(e) => {
          if (e.key === 'Escape') shut()
        }}
      >
        <div className={styles.drawerHead}>
          <p className={styles.drawerTitle}>{t('common.nav.menu')}</p>
          <button ref={close} type="button" className={styles.tool} onClick={shut}>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            <span className={styles.hidden}>{t('common.nav.close')}</span>
          </button>
        </div>
        <nav className={styles.drawerNav} aria-label={t('common.nav.label')}>
          <ul className={styles.drawerList}>
            {items.map((item, i) => (
              <li key={item.id}>
                {item.children.length ? (
                  <>
                    <button type="button" className={styles.drawerRow} aria-expanded={sub === item.id} onClick={() => setSub(sub === item.id ? null : item.id)}>
                      {item.label}
                      <Chevron open={sub === item.id} />
                    </button>
                    {sub === item.id ? (
                      <ul className={styles.drawerSub}>
                        <li>
                          <Link href={item.href} className={styles.drawerSubLink}>
                            {t('common.nav.shopAll', { name: item.label })}
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <Link href={child.href} className={styles.drawerSubLink}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <Link href={item.href} className={styles.drawerRow}>
                    {item.label}
                  </Link>
                )}
                {/* Brands sits second, after the first menu item, as it does in the desktop menu. */}
                {i === 0 && brands.length ? (
                  <div className={styles.drawerBrands}>
                    <button type="button" className={styles.drawerRow} aria-expanded={brandsOpen} onClick={() => setBrandsOpen(!brandsOpen)}>
                      {brandsLabel}
                      <Chevron open={brandsOpen} />
                    </button>
                    {brandsOpen ? (
                      <ul className={styles.drawerChips}>
                        {brands.map((b) => (
                          <li key={b.id}>
                            <Link href={b.href} className={styles.drawerChip}>
                              {b.label}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href={allBrands.href} className={styles.drawerChipAll}>
                            {allBrands.label}
                          </Link>
                        </li>
                      </ul>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <ul className={styles.drawerLinks}>
            {links.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className={styles.drawerLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
