'use client'

import { useEffect, useState } from 'react'
import { Link, useReducedMotion } from '@dripfunnel/storefront-core/theme'
import { layout as styles } from '../styles/layout'

export type Notice = { id: string; text: string; href: string | null }

/** The strip above the header: the store's running offers first, then its own notes, one at a time. */
export const Announcement = ({ notices, label }: { notices: readonly Notice[]; label: string }) => {
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const reduced = useReducedMotion()
  const count = notices.length
  useEffect(() => {
    if (count < 2 || held || reduced) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 5000)
    return () => clearInterval(timer)
  }, [count, held, reduced])
  if (count === 0) return null
  return (
    <aside className={styles.announce} aria-label={label} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className={styles.announceTrack}>
        {notices.map((n, i) => (
          <p key={n.id} className={i === index % count ? styles.announceOn : styles.announceOff} aria-hidden={i === index % count ? undefined : true} inert={i !== index % count}>
            {n.href ? (
              <Link href={n.href} className={styles.announceLink}>
                {n.text}
              </Link>
            ) : (
              n.text
            )}
          </p>
        ))}
      </div>
    </aside>
  )
}
