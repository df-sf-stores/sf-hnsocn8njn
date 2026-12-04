import { clsx } from 'clsx'

// The home styles' Tailwind classes, by the names the theme's markup uses (storefront ARCHITECTURE §3.4 "Classes").
// Every section shares the header's column, so they all line up with the logo and the footer. Spacing keeps to 8px steps.
const focusRing = 'focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'
const sectionBase = clsx('box-border w-[min(100%,1440px)] mx-auto px-4 sm:px-6 lg:px-8')
const buttonBase = clsx('inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold no-underline [font-family:inherit] cursor-pointer [transition:background-color_160ms_ease,color_160ms_ease,border-color_160ms_ease]', focusRing)
const tileBase = clsx('group/home-tile relative flex h-full flex-col overflow-hidden rounded-card no-underline [transition:transform_220ms_ease,box-shadow_220ms_ease,border-color_220ms_ease] hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0', focusRing)
const bandBase = clsx(tileBase, 'min-h-32 justify-between gap-4 p-5 text-ink sm:min-h-36 sm:p-6')

export const home = {
  section: clsx(sectionBase, 'pt-12 flex flex-col gap-6 md:pt-16 lg:pt-20 lg:gap-8'),
  head: clsx('flex flex-wrap items-end justify-between gap-x-6 gap-y-3'),
  headCopy: clsx('flex min-w-0 flex-col gap-1.5'),
  eyebrow: clsx('m-0 text-accent text-[12.5px] font-bold tracking-[0.1em] uppercase'),
  heading: clsx('m-0 font-heading text-[24px] font-[var(--heading-weight)] tracking-[var(--heading-spacing)] leading-[1.15] [text-wrap:balance] md:text-[30px] lg:text-[34px]'),
  sub: clsx('m-0 max-w-[60ch] text-muted text-[15px]'),
  viewAll: clsx('inline-flex min-h-11 items-center gap-1.5 rounded-full px-1 text-accent text-[14.5px] font-semibold no-underline hover:underline underline-offset-4', focusRing),
  arrow: clsx('w-4 h-4 shrink-0 [fill:none] [stroke:currentcolor] [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]'),

  // Shop by brand: a sideways row on phones, a grid from 768px.
  brands: clsx('-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 m-0 list-none [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-[repeat(4,minmax(0,1fr))] lg:grid-cols-[repeat(8,minmax(0,1fr))] md:gap-4 md:overflow-visible md:p-0'),
  brandCell: clsx('w-[44vw] max-w-[200px] shrink-0 snap-start md:w-auto md:max-w-none'),
  brand: clsx(tileBase, 'border border-line bg-surface text-ink hover:border-transparent'),
  brandPicture: clsx('relative flex h-28 items-center justify-center border-b border-b-line bg-surface px-5 py-6 md:h-32'),
  brandLogo: clsx('block box-border h-full max-h-14 w-auto max-w-full object-contain [transition:transform_400ms_ease] group-hover/home-tile:scale-[1.06] motion-reduce:group-hover/home-tile:scale-100'),
  brandImage: clsx('block box-border h-full w-auto max-w-full object-contain mix-blend-multiply [transition:transform_400ms_ease] group-hover/home-tile:scale-[1.06] motion-reduce:group-hover/home-tile:scale-100'),
  brandMonogram: clsx('flex w-16 h-16 items-center justify-center rounded-full bg-surface text-accent text-[28px] font-extrabold shadow-card'),
  brandFoot: clsx('flex items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-3.5'),
  brandName: clsx('min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[15px] sm:text-[17px] font-extrabold tracking-[-0.02em]'),
  brandGo: clsx('hidden sm:flex w-8 h-8 shrink-0 items-center justify-center rounded-full bg-soft text-ink [transition:background-color_200ms_ease,color_200ms_ease] group-hover/home-tile:bg-accent group-hover/home-tile:text-accent-ink'),
  brandSkeleton: clsx('h-[172px] rounded-card bg-soft animate-shimmer md:h-[188px]'),

  // Shop by category.
  categories: clsx('m-0 p-0 grid list-none gap-3 grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))]'),
  category: clsx(tileBase, 'border border-line bg-surface text-ink hover:border-transparent'),
  categoryPicture: clsx('relative overflow-hidden aspect-square bg-soft'),
  categoryImage: clsx('block w-full h-full object-cover [transition:transform_500ms_cubic-bezier(.2,.8,.2,1)] group-hover/home-tile:scale-[1.05] motion-reduce:group-hover/home-tile:scale-100'),
  categoryFoot: clsx('flex items-center justify-between gap-2 px-4 py-3.5'),
  categoryName: clsx('min-w-0 text-[15px] font-bold leading-[1.25] wrap-anywhere sm:text-[16px]'),
  categorySkeleton: clsx('aspect-[4/5] rounded-card bg-soft animate-shimmer'),

  // Spotlight.
  spotlight: clsx('grid overflow-hidden rounded-[24px] border border-line bg-surface grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'),
  spotlightStage: clsx('relative flex items-center justify-center bg-[radial-gradient(70%_70%_at_50%_45%,#ffffff,#eef2fb)] p-8 md:p-12'),
  spotlightFrame: clsx('relative w-full max-w-[380px] aspect-square'),
  spotlightImage: clsx('block w-full h-full object-contain mix-blend-multiply'),
  spotlightOff: clsx('absolute top-5 left-5 inline-flex flex-col items-center justify-center w-20 h-20 rounded-full bg-deal text-white text-[20px] font-extrabold leading-none shadow-lift md:top-8 md:left-8 md:w-24 md:h-24 md:text-[24px]'),
  spotlightOffWord: clsx('mt-0.5 text-[11px] font-bold tracking-[0.08em] uppercase md:text-[12px]'),
  spotlightCopy: clsx('flex flex-col items-start justify-center gap-4 px-6 py-8 md:px-12 md:py-12'),
  spotlightName: clsx('m-0 font-heading text-[28px] font-extrabold tracking-[-0.03em] leading-[1.1] [text-wrap:balance] wrap-anywhere md:text-[40px]'),
  spotlightSpecs: clsx('m-0 flex flex-wrap gap-2'),
  spotlightSpec: clsx('inline-flex min-h-8 items-center rounded-full bg-soft px-3 text-ink-soft text-[13px] font-semibold'),
  spotlightPrice: clsx('[--df-price-size:30px] [--df-sealed-size:13px] [&::part(amount)]:font-extrabold [&::part(amount)]:tracking-[-0.02em] [&::part(was)]:ml-2 [&::part(was)]:text-muted [&::part(was)]:text-[17px] [&::part(was)]:font-normal [&::part(tax)]:block [&::part(tax)]:mt-1 [&::part(tax)]:text-muted'),
  spotlightActions: clsx('mt-2 flex w-full flex-wrap gap-3 sm:w-auto'),
  spotlightBuy: clsx(buttonBase, 'flex-1 border border-accent bg-accent text-accent-ink hover:bg-ink hover:border-ink disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:min-w-44'),
  spotlightBought: clsx(buttonBase, 'flex-1 border border-deal bg-deal text-white sm:flex-none sm:min-w-44'),
  spotlightView: clsx(buttonBase, 'flex-1 border border-line bg-surface text-ink hover:border-ink sm:flex-none'),
  spotlightSkeleton: clsx('h-[560px] rounded-[24px] bg-soft animate-shimmer md:h-[460px]'),

  // Latest arrivals row.
  carouselButtons: clsx('hidden items-center gap-2 md:flex'),
  carouselButton: clsx('inline-flex w-11 h-11 items-center justify-center rounded-full border border-line bg-surface p-0 text-ink cursor-pointer [transition:background-color_160ms_ease,border-color_160ms_ease] hover:border-ink disabled:cursor-default disabled:opacity-40 disabled:hover:border-line', focusRing),
  carousel: clsx('-mx-4 m-0 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-4 pt-1 list-none scroll-px-4 [scrollbar-width:none] sm:-mx-6 sm:gap-4 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-0 lg:scroll-px-0'),
  slide: clsx('flex w-[calc((100%-12px)/2)] shrink-0 snap-start sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)] xl:w-[calc((100%-64px)/5)]'),

  // Shop by budget.
  bands: clsx('m-0 p-0 grid list-none gap-3 grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))]'),
  band1: clsx(bandBase, '[background:var(--band-1)]'),
  band2: clsx(bandBase, '[background:var(--band-2)]'),
  band3: clsx(bandBase, '[background:var(--band-3)]'),
  band4: clsx(bandBase, '[background:var(--band-4)]'),
  bandLabel: clsx('m-0 text-ink-soft text-[12.5px] font-semibold tracking-[0.06em] uppercase'),
  bandName: clsx('m-0 text-[19px] font-extrabold tracking-[-0.02em] leading-[1.2] wrap-anywhere sm:text-[22px]'),
  bandFoot: clsx('flex items-center justify-between gap-2 text-ink-soft text-[13.5px] font-semibold'),
  bandGo: clsx('flex w-9 h-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-card [transition:transform_200ms_ease] group-hover/home-tile:translate-x-0.5'),

  // Why shop here.
  promises: clsx('m-0 grid list-none gap-3 rounded-[24px] bg-soft p-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-4 sm:p-6 md:grid-cols-[repeat(3,minmax(0,1fr))] lg:grid-cols-[repeat(5,minmax(0,1fr))] lg:p-8'),
  promise: clsx('flex min-w-0 flex-col items-start gap-3 rounded-card bg-surface p-4 shadow-card last:col-span-2 md:last:col-span-1 lg:p-5'),
  promiseLink: clsx('flex min-w-0 flex-col items-start gap-3 text-ink no-underline rounded-[10px] hover:text-accent', focusRing),
  promiseIcon: clsx('flex w-11 h-11 shrink-0 items-center justify-center rounded-[12px] bg-accent-soft text-accent'),
  promiseSvg: clsx('w-5.5 h-5.5 [fill:none] [stroke:currentcolor] [stroke-width:1.7] [stroke-linecap:round] [stroke-linejoin:round]'),
  promiseText: clsx('flex flex-col gap-1'),
  promiseTitle: clsx('block text-[15px] font-bold'),
  promiseBody: clsx('block text-muted text-[13.5px] leading-[1.5]'),

  // Account prompt.
  signup: clsx('relative grid items-center gap-6 overflow-hidden rounded-[24px] bg-ink p-7 text-white grid-cols-[minmax(0,1fr)] [background-image:radial-gradient(60%_120%_at_100%_0%,rgb(29_78_216/0.55),transparent_70%)] md:grid-cols-[minmax(0,1fr)_auto] md:p-12'),
  signupCopy: clsx('flex min-w-0 flex-col gap-3'),
  signupEyebrow: clsx('m-0 text-[#a5b8ff] text-[12.5px] font-bold tracking-[0.1em] uppercase'),
  signupTitle: clsx('m-0 max-w-[26ch] font-heading text-[24px] font-extrabold tracking-[-0.03em] leading-[1.15] [text-wrap:balance] md:text-[32px]'),
  signupBody: clsx('m-0 max-w-[52ch] text-[rgb(255_255_255/0.78)] text-[15.5px]'),
  signupActions: clsx('flex flex-wrap gap-3'),
  signupPrimary: clsx(buttonBase, 'bg-white text-ink hover:bg-accent-soft focus-visible:[outline:2px_solid_#fff]'),
  signupSecondary: clsx(buttonBase, 'border border-[rgb(255_255_255/0.35)] text-white hover:bg-[rgb(255_255_255/0.1)] focus-visible:[outline:2px_solid_#fff]'),
}
