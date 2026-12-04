'use client'

import type { ReactNode } from 'react'
import { useScrollProgress } from '@dripfunnel/storefront-core/theme'
import { layout as styles } from '../styles/layout'

/** The header stays at the top of the screen, lifting off the page with a soft shadow once the page scrolls. */
export const StickyHeader = ({ children }: { children: ReactNode }) => {
  const progress = useScrollProgress()
  return <header className={progress > 0 ? styles.headerRaised : styles.header}>{children}</header>
}
