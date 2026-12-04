'use client'

import { useState, type ReactNode } from 'react'
import { useStorefront } from '@dripfunnel/storefront-core/theme'
import { layout as styles } from '../styles/layout'

/**
 * The header's search: always open on a wide screen; on a phone or tablet a button opens it as a full-width row under
 * the header. The search field itself is core's, passed in as `children`.
 */
export const SearchToggle = ({ children }: { children: ReactNode }) => {
  const { t } = useStorefront()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={styles.searchToggle} aria-expanded={open} aria-controls="site-search" onClick={() => setOpen(!open)}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </>
          )}
        </svg>
        <span className={styles.hidden}>{open ? t('common.tools.closeSearch') : t('common.tools.search')}</span>
      </button>
      <div id="site-search" className={open ? styles.searchOpen : styles.searchPanel}>
        {children}
      </div>
    </>
  )
}
