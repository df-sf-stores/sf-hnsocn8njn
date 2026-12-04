'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { home as styles } from '../styles/home'

/** A row that scrolls sideways, snapping to each card, with previous and next buttons beside its heading. */
export const Carousel = ({ head, label, previous, next, children }: { head: ReactNode; label: string; previous: string; next: string; children: ReactNode }) => {
  const track = useRef<HTMLUListElement>(null)
  const [ends, setEnds] = useState({ start: true, end: false })
  const measure = () => {
    const el = track.current
    if (!el) return
    setEnds({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }
  useEffect(measure, [children])
  const move = (direction: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
  }
  return (
    <>
      <div className={styles.head}>
        {head}
        <div className={styles.carouselButtons}>
          <button type="button" className={styles.carouselButton} aria-label={previous} disabled={ends.start} onClick={() => move(-1)}>
            <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className={styles.carouselButton} aria-label={next} disabled={ends.end} onClick={() => move(1)}>
            <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <ul ref={track} className={styles.carousel} aria-label={label} onScroll={measure}>
        {children}
      </ul>
    </>
  )
}
