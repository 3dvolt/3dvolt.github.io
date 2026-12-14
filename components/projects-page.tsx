'use client'

import { useState } from 'react'
import { categories, categoryOf, profile, projectsByDate, type Category, type Project } from '@/lib/site'
import { ContactBand, Footer, Header } from './iso/chrome'
import { Cube, catColor, focusRing, muted } from './iso/primitives'

const order: Category[] = ['ai', 'hardware', 'web', 'chain']

function byYear(list: Project[]) {
  const map = new Map<number, Project[]>()
  for (const p of list) map.set(p.year, [...(map.get(p.year) ?? []), p])
  return [...map.entries()]
}

export function ProjectsPage() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const list = projectsByDate.filter((p) => filter === 'all' || categoryOf(p) === filter)
  const count = (c: Category) => projectsByDate.filter((p) => categoryOf(p) === c).length

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
        <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">Projects</h1>
        <p className="mt-5 max-w-[52ch] text-[19px] leading-[1.55]" style={{ color: muted }}>
          {projectsByDate.length} projects since {profile.since}: devices, platforms and AI products built for startups and
          companies.
        </p>

        <div role="group" aria-label="Filter by discipline" className="mt-10 flex flex-wrap gap-2.5">
          {(['all', ...order] as const).map((c) => {
            const active = filter === c
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={
                  'flex items-center gap-2 rounded-[12px] px-4 py-2.5 text-[15px] font-semibold transition-transform ' +
                  (active
                    ? 'translate-y-0.5 bg-[#1D2140] text-white shadow-[0_1px_0_#0d1030]'
                    : 'bg-white shadow-[0_3px_0_#DCE1F0] hover:-translate-y-0.5') +
                  ' ' +
                  focusRing
                }
              >
                {c !== 'all' && <Cube c={catColor[c]} size={20} />}
                {c === 'all' ? 'All' : categories[c].label}
                <span className={'tabular-nums ' + (active ? 'text-white/60' : 'text-[#5B6080]')}>
                  {c === 'all' ? projectsByDate.length : count(c)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-14 space-y-14" aria-live="polite">
          {byYear(list).map(([year, items]) => (
            <section key={year} aria-labelledby={`y-${year}`}>
              <div className="flex items-center gap-4">
                <h2 id={`y-${year}`} className="text-[32px] font-semibold tabular-nums tracking-[-0.02em]">
                  {year}
                </h2>
                <span aria-hidden className="h-[2px] flex-1 bg-[#DCE1F0]" />
              </div>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {items.map((p) => {
                  const c = categoryOf(p)
                  return (
                    <li key={p.title} className="rounded-[16px] bg-white p-6 shadow-[0_3px_0_#DCE1F0]">
                      <div className="flex items-start gap-4">
                        <Cube c={catColor[c]} size={30} />
                        <div>
                          <p className="text-[13px] font-medium" style={{ color: muted }}>
                            {categories[c].label}
                          </p>
                          <h3 className="mt-0.5 text-[19px] font-semibold leading-snug">{p.title}</h3>
                        </div>
                      </div>
                      <p className="mt-4 text-[16px] leading-[1.6]" style={{ color: muted }}>
                        {p.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {p.technologies.map((t) => (
                          <li key={t} className="rounded-full bg-[#F1F3FA] px-3 py-1 text-[13px]" style={{ color: muted }}>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <ContactBand />
      <Footer />
    </>
  )
}
