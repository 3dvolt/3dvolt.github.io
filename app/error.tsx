'use client'

import { Cube, button, color, ink, muted } from '@/components/iso/primitives'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <Cube c={color.chain} size={64} className="rotate-12" />
      <h1 className="mt-8 text-[clamp(2.75rem,7vw,4.5rem)] font-semibold leading-none tracking-[-0.03em]">Something went wrong</h1>
      <p className="mt-5 max-w-[44ch] text-[19px] leading-[1.55]" style={{ color: muted }}>
        The page failed to load. Try again, or go back to the home page.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-5">
        <button onClick={() => reset()} className={button + ' text-white'} style={{ background: ink }}>
          Try again
        </button>
        <a href="/" className="text-[16px] font-semibold underline underline-offset-4">
          Home page
        </a>
      </div>
    </main>
  )
}
