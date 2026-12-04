'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from '@dripfunnel/storefront-core/theme'
import { hero as styles } from '../styles/hero'

export type Slide = { id: string; label: string; content: ReactNode }

type Labels = { region: string; previous: string; next: string; pause: string; play: string; goTo: readonly string[] }

const interval = 3000

/**
 * The home page's banners: one shown at a time, cross-fading. Plays on its own unless the shopper asked for less motion,
 * and holds while the pointer or focus is on it or after the pause button (WCAG 2.2.2). Swipes on touch screens.
 */
export const HeroSlider = ({ slides, labels }: { slides: readonly Slide[]; labels: Labels }) => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const reduced = useReducedMotion()
  const touchX = useRef<number | null>(null)
  const count = slides.length
  const go = (next: number) => setIndex(((next % count) + count) % count)
  const playing = count > 1 && !paused && !held && !reduced

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => clearInterval(timer)
  }, [playing, count, index])

  if (count === 0) return null
  return (
    <section
      className={styles.root}
      aria-roledescription="carousel"
      aria-label={labels.region}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => {
        touchX.current = e.changedTouches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        const start = touchX.current
        const end = e.changedTouches[0]?.clientX
        touchX.current = null
        if (start === null || end === undefined || Math.abs(end - start) < 40) return
        go(end < start ? index + 1 : index - 1)
      }}
    >
      <div className={styles.track}>
        {slides.map((slide, i) => (
          <div key={slide.id} className={i === index ? styles.slideOn : styles.slide} role="group" aria-roledescription="slide" aria-label={slide.label} aria-hidden={i === index ? undefined : true} inert={i !== index}>
            {slide.content}
          </div>
        ))}
      </div>
      {count > 1 ? (
        <>
          <button type="button" className={styles.prev} aria-label={labels.previous} onClick={() => go(index - 1)}>
            <svg className={styles.arrowIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className={styles.next} aria-label={labels.next} onClick={() => go(index + 1)}>
            <svg className={styles.arrowIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className={styles.controls}>
            {reduced ? null : (
              <button type="button" className={styles.pause} aria-label={paused ? labels.play : labels.pause} onClick={() => setPaused(!paused)}>
                <svg className={styles.pauseIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M8 5h3v14H8zM13 5h3v14h-3z" />}
                </svg>
              </button>
            )}
            <div className={styles.dots}>
              {slides.map((slide, i) => (
                <button key={slide.id} type="button" className={i === index ? styles.dotOn : styles.dot} aria-label={labels.goTo[i] ?? slide.label} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}>
                  <span className={i === index ? styles.dotBarOn : styles.dotBar} />
                </button>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </section>
  )
}
