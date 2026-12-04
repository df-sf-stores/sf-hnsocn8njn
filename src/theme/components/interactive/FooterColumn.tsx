'use client'

import { useState, type ReactNode } from 'react'
import { layout as styles } from '../styles/layout'

/** A footer column: a heading over its links on a tablet or wider, a section that opens and closes on a phone. */
export const FooterColumn = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.column}>
      <h2 className={styles.columnHeading}>{title}</h2>
      <button type="button" className={styles.columnToggle} aria-expanded={open} aria-controls={`footer-${id}`} onClick={() => setOpen(!open)}>
        {title}
        <svg className={open ? styles.columnChevronOpen : styles.columnChevron} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div id={`footer-${id}`} className={open ? styles.columnBodyOpen : styles.columnBody}>
        {children}
      </div>
    </div>
  )
}
