import Link from 'next/link'
import { contacts, profile } from '@/lib/site'
import { Cube, color, focusRing, ink, muted } from './primitives'

export function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
      <Link href="/" className={'flex items-center gap-2.5 rounded-md text-[19px] font-semibold ' + focusRing}>
        <Cube c={color.print} size={28} />
        {profile.name}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6 text-[15px]" style={{ color: muted }}>
        <Link href="/#services" className={'hidden rounded-sm hover:text-[#1D2140] md:inline ' + focusRing}>
          Services
        </Link>
        <Link href="/#ai" className={'hidden rounded-sm hover:text-[#1D2140] md:inline ' + focusRing}>
          AI
        </Link>
        <Link href="/#experience" className={'hidden rounded-sm hover:text-[#1D2140] md:inline ' + focusRing}>
          Experience
        </Link>
        <Link href="/roadmap" className={'rounded-sm hover:text-[#1D2140] ' + focusRing}>
          Projects
        </Link>
        <Link href="/#contact" className={'rounded-sm hover:text-[#1D2140] ' + focusRing}>
          Contact
        </Link>
      </nav>
    </header>
  )
}

export function ContactBand() {
  return (
    <section id="contact" className="scroll-mt-6" style={{ background: color.print }}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div>
          <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.03em]" style={{ color: ink }}>
            Contact
          </h2>
          <ul className="mt-10 flex flex-wrap gap-3">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={
                    'block rounded-[12px] bg-white px-5 py-3 text-[16px] shadow-[0_4px_0_rgba(29,33,64,.35)] transition-transform hover:-translate-y-0.5 ' +
                    focusRing
                  }
                  style={{ color: ink }}
                >
                  <span className="font-semibold">{c.label}</span>
                  {c.value && <span style={{ color: muted }}> {c.value}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-[14px] sm:px-8" style={{ color: muted }}>
      <span>
        © {new Date().getFullYear()} {profile.name}, based in {profile.location}
      </span>
      <span className="flex gap-5">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={'rounded-sm hover:text-[#1D2140] ' + focusRing}
          >
            {c.label}
          </a>
        ))}
      </span>
    </footer>
  )
}
