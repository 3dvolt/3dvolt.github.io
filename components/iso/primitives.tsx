import type { Category } from '@/lib/site'

/*
  Isometric design tokens.
  Background #F1F3FA, ink #1D2140, muted #5B6080, platform #DCE1F0.
  Each discipline is an object with its own colour.
*/

export const ink = '#1D2140'
export const muted = '#5B6080'
export const paper = '#F1F3FA'
export const platform = '#DCE1F0'

export const color = {
  hardware: '#4FD1A5',
  print: '#9B8CFF',
  web: '#5AA9FF',
  ai: '#FFD35A',
  chain: '#FF6F91',
}

export const catColor: Record<Category, string> = {
  ai: color.ai,
  hardware: color.hardware,
  web: color.web,
  chain: color.chain,
}

/** Lighten (f > 0) or darken (f < 0) a hex colour. */
export function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16)
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f))))
  return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`
}

/** Small isometric cube used as an icon and colour key. */
export function Cube({ c, size = 40, className = '' }: { c: string; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden className={'shrink-0 ' + className}>
      <polygon points="20,4 36,12 20,20 4,12" fill={shade(c, 0.35)} />
      <polygon points="4,12 20,20 20,36 4,28" fill={c} />
      <polygon points="36,12 20,20 20,36 36,28" fill={shade(c, -0.18)} />
    </svg>
  )
}

export const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2140]'

/** Raised button in the style of a key on the bench. */
export const button =
  'inline-block rounded-[12px] px-6 py-3.5 text-[16px] font-semibold shadow-[0_4px_0_#0d1030] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#0d1030] ' +
  focusRing
