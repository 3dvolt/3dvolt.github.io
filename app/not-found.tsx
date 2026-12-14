import Link from 'next/link'
import { Footer, Header } from '@/components/iso/chrome'
import { Cube, button, color, ink, muted } from '@/components/iso/primitives'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-start justify-center px-5 py-20 sm:px-8">
        <Cube c={color.print} size={64} className="-rotate-12" />
        <h1 className="mt-8 text-[clamp(2.75rem,7vw,4.5rem)] font-semibold leading-none tracking-[-0.03em]">Page not found</h1>
        <p className="mt-5 max-w-[44ch] text-[19px] leading-[1.55]" style={{ color: muted }}>
          This page does not exist or has moved.
        </p>
        <Link href="/" className={button + ' mt-10 text-white'} style={{ background: ink }}>
          Back to the home page
        </Link>
      </main>
      <Footer />
    </>
  )
}
