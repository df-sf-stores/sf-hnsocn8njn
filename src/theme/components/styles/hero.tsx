import { clsx } from 'clsx'

// The home page's banner slider. Phones: the tall picture, copy over its top. 768px and up: the wide picture, copy on its left.
const focusOnDark = 'focus-visible:[outline:2px_solid_#fff] focus-visible:outline-offset-[2px]'
const slideBase = clsx('relative [grid-area:1/1] [transition:opacity_700ms_ease,visibility_700ms] motion-reduce:transition-none')
const control = clsx('items-center justify-center rounded-full border-0 bg-[rgb(255_255_255/0.92)] text-ink shadow-card cursor-pointer [transition:background-color_160ms_ease,transform_160ms_ease] hover:bg-white hover:scale-[1.05] motion-reduce:hover:scale-100 focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]')
const buttonBase = clsx('min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold no-underline [transition:background-color_160ms_ease,color_160ms_ease,transform_160ms_ease] hover:-translate-y-px motion-reduce:hover:translate-y-0')
const dotBase = clsx('inline-flex h-11 min-w-6 items-center justify-center border-0 bg-transparent p-0 cursor-pointer focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[-6px] focus-visible:rounded-full')
const dotBarBase = clsx('block h-1.5 rounded-full [transition:width_300ms_ease,background-color_300ms_ease]')

export const hero = {
  wrap: clsx('box-border w-full'),
  root: clsx('relative overflow-hidden bg-stage'),
  credit: clsx('m-0 px-4 pt-1.5 text-right text-[11px] leading-[1.4] text-muted'),
  track: clsx('grid'),
  slide: clsx(slideBase, 'opacity-0 invisible'),
  slideOn: clsx(slideBase, 'opacity-100 visible'),
  media: clsx('relative aspect-[4/5] md:aspect-auto md:h-[400px] lg:h-[440px] xl:h-[480px]'),
  imageMobile: clsx('absolute inset-0 block w-full h-full object-cover object-bottom md:hidden'),
  imageDesktop: clsx('absolute inset-0 hidden w-full h-full object-cover object-right md:block'),
  copyDark: clsx('absolute inset-x-0 top-0 flex flex-col items-start gap-3 px-6 pt-8 text-white sm:px-10 sm:pt-12 md:inset-y-0 md:right-auto md:w-[min(58%,600px)] md:justify-center md:gap-4 md:pt-0 md:pl-12 lg:pl-16'),
  copyLight: clsx('absolute inset-x-0 top-0 flex flex-col items-start gap-3 px-6 pt-8 text-ink sm:px-10 sm:pt-12 md:inset-y-0 md:right-auto md:w-[min(58%,600px)] md:justify-center md:gap-4 md:pt-0 md:pl-12 lg:pl-16'),
  eyebrowDark: clsx('m-0 inline-flex items-center gap-2 rounded-full bg-[rgb(255_255_255/0.14)] px-3 py-1 text-[12px] font-semibold tracking-[0.06em] uppercase'),
  eyebrowLight: clsx('m-0 inline-flex items-center gap-2 rounded-full bg-[rgb(15_17_21/0.07)] px-3 py-1 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#9a3412]'),
  title: clsx('m-0 max-w-[16ch] font-heading text-[clamp(26px,7.4vw,40px)] font-extrabold tracking-[-0.035em] leading-[1.05] [text-wrap:balance] md:text-[clamp(36px,4.2vw,58px)]'),
  leadDark: clsx('m-0 hidden max-w-[44ch] text-[16px] leading-[1.6] text-[rgb(255_255_255/0.82)] sm:block md:text-[17px]'),
  leadLight: clsx('m-0 hidden max-w-[44ch] text-[16px] leading-[1.6] text-ink-soft sm:block md:text-[17px]'),
  actions: clsx('mt-1 flex flex-wrap gap-3 md:mt-2'),
  primaryDark: clsx(buttonBase, 'inline-flex bg-white text-ink hover:bg-accent-soft', focusOnDark),
  primaryLight: clsx(buttonBase, 'inline-flex bg-ink text-white hover:bg-accent focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  secondaryDark: clsx(buttonBase, 'hidden border border-[rgb(255_255_255/0.4)] text-white hover:bg-[rgb(255_255_255/0.12)] sm:inline-flex', focusOnDark),
  secondaryLight: clsx(buttonBase, 'hidden border border-[rgb(15_17_21/0.25)] text-ink hover:bg-[rgb(15_17_21/0.06)] sm:inline-flex focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  arrow: clsx('w-4 h-4 shrink-0 [fill:none] [stroke:currentcolor] [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]'),

  prev: clsx(control, 'absolute top-1/2 left-4 z-2 hidden w-12 h-12 -translate-y-1/2 hover:-translate-y-1/2 lg:flex'),
  next: clsx(control, 'absolute top-1/2 right-4 z-2 hidden w-12 h-12 -translate-y-1/2 hover:-translate-y-1/2 lg:flex'),
  arrowIcon: clsx('w-5 h-5 [fill:none] [stroke:currentcolor] [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]'),
  controls: clsx('absolute bottom-3 left-1/2 z-2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[rgb(255_255_255/0.92)] pl-1 pr-2.5 shadow-card md:bottom-5'),
  pause: clsx('inline-flex w-11 h-11 items-center justify-center rounded-full border-0 bg-transparent p-0 text-ink cursor-pointer hover:bg-soft focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[-4px]'),
  pauseIcon: clsx('w-4 h-4 fill-current'),
  dots: clsx('flex items-center gap-0.5'),
  dot: clsx(dotBase),
  dotOn: clsx(dotBase),
  dotBar: clsx(dotBarBase, 'w-2 bg-[rgb(15_17_21/0.3)]'),
  dotBarOn: clsx(dotBarBase, 'w-6 bg-ink'),
}
