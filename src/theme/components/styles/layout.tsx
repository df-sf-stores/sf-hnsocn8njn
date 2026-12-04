import { clsx } from 'clsx'

// The layout styles' Tailwind classes, by the names the theme's markup uses (storefront ARCHITECTURE §3.4 "Classes").
// Phones and tablets get the drawer and a centred logo; the full menu and search bar start at 1024px (lg).
const focusRing = 'focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'
const subnavBase = clsx('pl-4 flex flex-col lg:p-2 lg:border lg:border-line lg:absolute lg:top-[calc(100%_+_4px)] lg:left-0 lg:z-40 lg:min-w-56 lg:rounded-[14px] lg:bg-surface lg:shadow-lift')
const headerBase = clsx('sticky top-0 z-30 bg-header-bg text-header-ink [transition:box-shadow_200ms_ease]')
const announceLine = clsx('m-0 [grid-area:1/1] flex items-center justify-center px-10 text-center overflow-hidden whitespace-nowrap text-ellipsis [transition:opacity_400ms_ease] motion-reduce:transition-none')
const drawerBase = clsx('fixed inset-y-0 left-0 z-50 flex w-[min(86vw,360px)] flex-col bg-surface text-ink shadow-lift [transition:transform_280ms_cubic-bezier(.2,.8,.2,1),visibility_280ms] motion-reduce:transition-none lg:hidden')
const columnChevronBase = clsx('w-5 h-5 [fill:none] [stroke:currentcolor] [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_200ms_ease]')
const drawerChevronBase = clsx('w-5 h-5 shrink-0 [fill:none] [stroke:currentcolor] [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_200ms_ease]')
const columnBodyBase = clsx('flex-col pb-3 sm:pb-0 sm:flex')

export const layout = {
  shell: clsx('[--df-sealed-font:var(--font-body)] [--df-sealed-color:var(--color-ink)] [--df-sealed-muted:var(--color-muted)] [--df-sealed-surface:var(--color-surface)] [--df-sealed-radius:var(--radius-card)] flex min-h-[100vh] flex-col overflow-x-clip bg-bg text-ink font-body text-[15px] leading-[1.55] antialiased'),
  preview: clsx('block'),
  main: clsx('w-full flex-1'),
  hidden: clsx('absolute overflow-hidden w-px h-px [clip-path:inset(50%)] whitespace-nowrap'),

  // Announcement strip.
  announce: clsx('bg-ink text-stage-ink text-[13px] font-medium'),
  announceTrack: clsx('grid box-border w-[min(100%,1440px)] h-9 mx-auto'),
  announceOn: clsx(announceLine, 'opacity-100'),
  announceOff: clsx(announceLine, 'opacity-0 invisible'),
  announceLink: clsx('text-stage-ink underline underline-offset-2 decoration-stage-muted hover:decoration-stage-ink focus-visible:[outline:2px_solid_var(--color-stage-ink)] focus-visible:outline-offset-[2px]'),

  // Header.
  header: clsx(headerBase, 'border-b border-b-line'),
  headerRaised: clsx(headerBase, 'border-b border-b-transparent shadow-header'),
  bar: clsx('relative flex box-border w-[min(100%,1440px)] min-h-16 flex-wrap items-center gap-x-1 mx-auto px-2 sm:px-4 lg:min-h-[76px] lg:flex-nowrap lg:gap-x-4 lg:px-6 xl:gap-x-6 xl:px-8'),
  start: clsx('flex w-[92px] shrink-0 items-center lg:hidden'),
  brand: clsx('flex min-w-0 flex-1 items-center justify-center text-header-ink font-heading text-[20px] font-[var(--brand-weight)] tracking-[var(--heading-spacing)] no-underline overflow-hidden whitespace-nowrap text-ellipsis rounded-[8px] focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px] lg:flex-none lg:justify-start'),
  logo: clsx('block w-auto max-w-full h-9 object-contain lg:h-11'),
  nav: clsx('hidden lg:flex lg:items-center lg:gap-x-0.5'),
  navItem: clsx('relative lg:flex lg:items-center'),
  navLink: clsx('relative py-0 px-2 xl:px-3 flex min-h-11 items-center rounded-[10px] text-header-ink text-[14px] xl:text-[14.5px] font-semibold no-underline whitespace-nowrap [transition:background-color_160ms_ease,color_160ms_ease] hover:bg-header-hover hover:text-accent', focusRing),
  subToggle: clsx('group/layout-subToggle hidden lg:-ml-2 lg:p-0 lg:border-0 lg:flex lg:w-7 lg:h-11 lg:items-center lg:justify-center lg:rounded-[8px] lg:bg-transparent lg:text-header-ink lg:cursor-pointer hover:text-accent', focusRing),
  subnav: clsx(subnavBase, 'hidden'),
  subnavBase,
  subnavOpen: clsx('lg:flex'),
  subLink: clsx('py-0 px-3 flex min-h-10 items-center rounded-[8px] text-ink text-[14px] font-medium no-underline hover:bg-soft hover:text-accent', focusRing),
  icon: clsx('w-6 h-6 [fill:none] [stroke:currentcolor] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] lg:group-[:nth-child(n)]/layout-subToggle:w-4 lg:group-[:nth-child(n)]/layout-subToggle:h-4'),

  searchToggle: clsx('order-3 inline-flex w-11 h-11 items-center justify-center rounded-[10px] bg-transparent border-0 p-0 text-header-ink cursor-pointer hover:bg-header-hover lg:hidden', focusRing),
  searchPanel: clsx('hidden lg:flex lg:order-none lg:min-w-0 lg:flex-1 lg:justify-center'),
  searchOpen: clsx('flex order-last basis-full pb-3 px-2 lg:order-none lg:basis-auto lg:min-w-0 lg:flex-1 lg:justify-center lg:p-0'),
  search: clsx(
    'relative flex w-full min-w-0 text-[14.5px] lg:max-w-[560px] [&_form]:flex [&_form]:w-full [&_form]:min-w-0',
    '[&_ul]:p-1.5 [&_ul]:m-0 [&_ul]:border [&_ul]:border-line [&_ul]:absolute [&_ul]:z-40 [&_ul]:top-[calc(100%_+_6px)] [&_ul]:right-0 [&_ul]:left-0 [&_ul]:rounded-card [&_ul]:bg-surface [&_ul]:shadow-lift [&_ul]:list-none',
    '[&_li]:rounded-[10px] [&_li]:cursor-pointer [&_li:hover]:bg-soft [&_li[aria-selected="true"]]:bg-soft [&_li:last-child]:py-2.5 [&_li:last-child]:px-2 [&_li:last-child]:text-accent [&_li:last-child]:font-semibold',
    '[&_li_a]:p-2 [&_li_a]:flex [&_li_a]:items-center [&_li_a]:gap-3 [&_li_a]:text-ink [&_li_a]:no-underline [&_li_img]:w-11 [&_li_img]:h-11 [&_li_img]:shrink-0 [&_li_img]:rounded-[8px] [&_li_img]:object-contain [&_li_img]:bg-surface [&_li_span]:flex-1',
    '[&_p]:m-0 [&_p]:p-3 [&_p]:absolute [&_p]:z-40 [&_p]:top-[calc(100%_+_6px)] [&_p]:right-0 [&_p]:left-0 [&_p]:rounded-card [&_p]:bg-surface [&_p]:shadow-lift [&_p]:text-muted [&_p:empty]:hidden',
    '[&_label]:absolute [&_label]:overflow-hidden [&_label]:w-px [&_label]:h-px [&_label]:[clip-path:inset(50%)] [&_label]:whitespace-nowrap',
    '[&_input]:py-0 [&_input]:pl-4.5 [&_input]:pr-3 [&_input]:border [&_input]:border-line [&_input]:min-w-0 [&_input]:min-h-11 [&_input]:flex-1 [&_input]:rounded-l-full [&_input]:bg-soft [&_input]:text-ink [&_input]:[font-family:inherit] [&_input]:[font-size:inherit] [&_input]:[line-height:inherit] [&_input]:[transition:background-color_160ms_ease,border-color_160ms_ease] [&_input:hover]:border-muted [&_input:focus]:bg-surface',
    '[&_button]:py-0 [&_button]:px-5 [&_button]:border [&_button]:border-accent [&_button]:min-h-11 [&_button]:rounded-r-full [&_button]:bg-accent [&_button]:text-accent-ink [&_button]:[font-family:inherit] [&_button]:[font-size:inherit] [&_button]:[line-height:inherit] [&_button]:font-semibold [&_button]:cursor-pointer [&_button:hover]:bg-ink [&_button:hover]:border-ink',
    '[&_input:focus-visible]:[outline:2px_solid_var(--color-focus)] [&_input:focus-visible]:outline-offset-[1px] [&_button:focus-visible]:[outline:2px_solid_var(--color-focus)] [&_button:focus-visible]:outline-offset-[2px]',
  ),

  // On a phone: search and cart on the right, balancing the menu button's 92px on the left so the logo sits centred.
  tools: clsx('order-3 flex shrink-0 items-center justify-end gap-x-1 lg:order-none'),
  toolWide: clsx('hidden lg:inline-flex lg:w-11 lg:h-11 lg:items-center lg:justify-center lg:rounded-[10px] lg:text-header-ink lg:relative hover:bg-header-hover hover:text-accent', focusRing),
  tool: clsx('relative inline-flex w-11 h-11 items-center justify-center rounded-[10px] border-0 p-0 bg-transparent text-header-ink cursor-pointer hover:bg-header-hover hover:text-accent', focusRing),
  count: clsx('absolute top-0.5 right-0 inline-flex min-w-[18px] h-[18px] box-border items-center justify-center px-1 rounded-full bg-accent text-accent-ink text-[11px] font-bold leading-none ring-2 ring-header-bg'),

  // Drawer.
  drawerToggle: clsx('relative inline-flex w-11 h-11 items-center justify-center rounded-[10px] border-0 p-0 bg-transparent text-header-ink cursor-pointer hover:bg-header-hover lg:hidden', focusRing),
  scrim: clsx('fixed inset-0 z-40 bg-[rgb(15_17_21/0.5)] opacity-0 invisible [transition:opacity_240ms_ease,visibility_240ms] motion-reduce:transition-none lg:hidden'),
  scrimOn: clsx('fixed inset-0 z-40 bg-[rgb(15_17_21/0.5)] opacity-100 visible [transition:opacity_240ms_ease] motion-reduce:transition-none lg:hidden'),
  drawer: clsx(drawerBase, '-translate-x-full invisible'),
  drawerOn: clsx(drawerBase, 'translate-x-0 visible'),
  drawerHead: clsx('flex min-h-16 items-center justify-between border-b border-b-line pl-5 pr-2'),
  drawerTitle: clsx('m-0 text-[17px] font-bold tracking-[-0.01em]'),
  drawerNav: clsx('flex-1 overflow-y-auto overscroll-contain px-3 py-3'),
  drawerList: clsx('m-0 p-0 list-none flex flex-col'),
  drawerRow: clsx('flex w-full min-h-12 items-center justify-between gap-3 rounded-[10px] border-0 bg-transparent px-3 text-left text-ink text-[16px] font-semibold no-underline [font-family:inherit] cursor-pointer hover:bg-soft', focusRing),
  drawerChevron: clsx(drawerChevronBase),
  drawerChevronOpen: clsx(drawerChevronBase, 'rotate-180'),
  drawerSub: clsx('m-0 mb-2 p-0 pl-3 list-none flex flex-col'),
  drawerSubLink: clsx('flex min-h-11 items-center rounded-[10px] px-3 text-ink-soft text-[15px] no-underline hover:bg-soft', focusRing),
  drawerBrands: clsx('flex flex-col'),
  drawerChips: clsx('m-0 mb-2 p-0 px-3 pt-1 list-none flex flex-wrap gap-2'),
  drawerChip: clsx('inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-ink text-[14px] font-semibold no-underline hover:border-accent hover:text-accent', focusRing),
  drawerChipAll: clsx('inline-flex min-h-11 items-center rounded-full bg-accent-soft px-4 text-accent text-[14px] font-semibold no-underline hover:bg-accent hover:text-accent-ink', focusRing),
  drawerLinks: clsx('m-0 mt-3 p-0 pt-3 border-t border-t-line list-none flex flex-col'),
  drawerLink: clsx('flex min-h-11 items-center rounded-[10px] px-3 text-ink-soft text-[15px] no-underline hover:bg-soft', focusRing),

  // Footer.
  footer: clsx('mt-20 bg-footer-bg text-footer-ink text-[14px] lg:mt-24'),
  footerInner: clsx('box-border w-[min(100%,1440px)] mx-auto px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-16'),
  columns: clsx('grid gap-x-8 gap-y-0 grid-cols-[minmax(0,1fr)] sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))_minmax(0,1.3fr)]'),
  about: clsx('flex min-w-0 flex-col gap-3 pb-8 sm:col-span-2 sm:pb-0 lg:col-span-1 lg:pr-8'),
  footerBrand: clsx('m-0 text-footer-ink font-heading text-[24px] font-[var(--brand-weight)] tracking-[var(--heading-spacing)] wrap-anywhere'),
  footerLogo: clsx('block w-auto max-w-[200px] h-11 object-contain object-[left_center] rounded-[8px] bg-surface p-1.5'),
  note: clsx('m-0 max-w-[40ch] text-footer-muted leading-[1.6]'),
  column: clsx('min-w-0 border-b border-b-footer-line sm:border-b-0'),
  columnHeading: clsx('hidden m-0 mb-3 text-footer-ink text-[13px] font-bold tracking-[0.08em] uppercase sm:block'),
  columnToggle: clsx('flex w-full min-h-13 items-center justify-between border-0 bg-transparent p-0 text-footer-ink text-[14px] font-bold tracking-[0.08em] uppercase [font-family:inherit] cursor-pointer sm:hidden focus-visible:[outline:2px_solid_var(--color-footer-ink)] focus-visible:outline-offset-[2px]'),
  columnChevron: clsx(columnChevronBase),
  columnChevronOpen: clsx(columnChevronBase, 'rotate-180'),
  columnBody: clsx(columnBodyBase, 'hidden'),
  columnBodyOpen: clsx(columnBodyBase, 'flex'),
  footerLink: clsx('flex min-h-11 items-center text-footer-muted no-underline [transition:color_160ms_ease] hover:text-footer-ink sm:min-h-9 focus-visible:[outline:2px_solid_var(--color-footer-ink)] focus-visible:outline-offset-[2px]'),
  contact: clsx('flex min-h-11 items-center gap-2.5 m-0 text-footer-muted wrap-anywhere sm:min-h-9'),
  contactIcon: clsx('w-4.5 h-4.5 shrink-0 [fill:none] [stroke:currentcolor] [stroke-width:1.7] [stroke-linecap:round] [stroke-linejoin:round]'),
  social: clsx('flex flex-wrap gap-2 pt-2'),
  socialLink: clsx('inline-flex min-h-11 items-center rounded-full border border-footer-line px-4 text-footer-ink text-[13px] font-semibold capitalize no-underline hover:bg-stage-raised focus-visible:[outline:2px_solid_var(--color-footer-ink)] focus-visible:outline-offset-[2px]'),
  pay: clsx('mt-10 flex flex-wrap items-center gap-3 border-t border-t-footer-line pt-6'),
  payLabel: clsx('m-0 mr-1 inline-flex items-center gap-2 text-footer-muted text-[13px]'),
  payList: clsx('m-0 p-0 list-none flex flex-wrap gap-2'),
  payChip: clsx('inline-flex h-9 items-center gap-2 rounded-[8px] border border-footer-line bg-stage-raised px-3 text-footer-ink text-[12.5px] font-semibold'),
  payIcon: clsx('w-5 h-5 [fill:none] [stroke:currentcolor] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]'),
  // Footer bottom bar: the footer's last child, so it shows the footer's own background (bg-footer-bg) with no seam.
  // Its height is padding-block x 2 + the 24px row: change py-[3px] to change it.
  baseBar: clsx('border-t border-t-[rgb(255_255_255/8%)]'),
  baseInner: clsx('box-border w-[min(100%,1440px)] mx-auto px-4 py-[3px] flex flex-col items-center gap-1 text-center text-[12px] font-semibold leading-6 text-[rgb(248_250_252/70%)] sm:flex-row sm:justify-between sm:gap-4 sm:text-left sm:px-6 lg:px-8'),
  copyright: clsx('m-0'),
  baseTools: clsx('flex flex-wrap items-center justify-center gap-4'),
  cookies: clsx('block [--df-sealed-color:rgb(248_250_252/70%)] [&::part(button)]:h-6 [&::part(button)]:min-h-0 [&::part(button)]:py-0 [&::part(button)]:px-1 [&::part(button)]:border-0 [&::part(button)]:bg-transparent [&::part(button)]:text-[12px] [&::part(button)]:font-semibold [&::part(button)]:leading-6 [&::part(button)]:text-[rgb(248_250_252/70%)] [&::part(button)]:cursor-pointer [&::part(button)]:[transition:color_0.2s_ease] [&::part(button):hover]:text-[#ff6633]'),
  // The vertical line before "Powered by": 1px x 24px; the 16px after it is baseTools' gap-4.
  divider: clsx('block w-px h-6 bg-[rgb(248_250_252/35%)]'),
  // "Powered by" and the logo, 10px apart.
  poweredGroup: clsx('inline-flex items-center gap-2.5'),
  powered: clsx('m-0'),
  // The logo link: 70% opacity, full on hover and keyboard focus.
  brandLink: clsx('inline-flex items-center rounded-[4px] opacity-70 [transition:opacity_0.2s_ease] hover:opacity-100 focus-visible:opacity-100 focus-visible:[outline:2px_solid_var(--color-footer-ink)] focus-visible:outline-offset-[2px]'),
  // The logo's width; its height follows from the 2077 x 369 ratio (about 18.5px).
  brandLogo: clsx('block w-[104px] h-auto'),
  // Core's own "Powered by", shown only when the store names a partner brand.
  partner: clsx('block [--df-sealed-muted:rgb(248_250_252/70%)]'),
  consent: clsx('block'),
  whatsapp: clsx('fixed z-30 right-4 bottom-4 flex w-14 h-14 items-center justify-center rounded-full bg-[#1f8f4e] text-white shadow-lift transition-transform duration-300 hover:scale-[1.06] motion-reduce:transition-none sm:right-6 sm:bottom-6', focusRing),
  whatsappIcon: clsx('w-7 h-7 fill-current'),
}
