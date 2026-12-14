import Link from 'next/link'
import {
  aiCapabilities,
  aiProjects,
  categories,
  categoryOf,
  experience,
  passions,
  profile,
  projectCount,
  recentProjects,
  services,
  skills,
} from '@/lib/site'
import { ContactBand, Footer, Header } from './iso/chrome'
import { Cube, button, catColor, color, focusRing, ink, muted, shade } from './iso/primitives'
import { Workshop } from './iso/workshop'

const serviceColor: Record<string, string> = {
  ai: color.ai,
  hardware: color.hardware,
  '3d': color.print,
  web: color.web,
  blockchain: color.chain,
}

const h2 = 'text-[36px] sm:text-[46px] font-semibold leading-none tracking-[-0.02em]'

export function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-6 px-5 pt-6 pb-6 sm:pb-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h1 className="mt-4 text-[clamp(3.25rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{profile.name}</h1>
            <p className="mt-6 max-w-[40ch] text-[20px] leading-[1.5]" style={{ color: muted }}>
              {profile.headline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href={`mailto:${profile.email}`} className={button + ' text-white'} style={{ background: ink }}>
                Email me
              </a>
              <Link href="/roadmap" className={'rounded-sm text-[16px] font-semibold underline underline-offset-4 ' + focusRing}>
                See all {projectCount} projects
              </Link>
            </div>
          </div>
          <figure className="max-sm:-mb-4 max-sm:-mt-12">
            <Workshop />
          </figure>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8">
          <h2 className={h2}>Services</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.slug} id={s.slug} className="scroll-mt-8">
                <Cube c={serviceColor[s.slug]} />
                <h3 className="mt-4 text-[22px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.55]" style={{ color: muted }}>
                  {s.text}
                </p>
                <p className="mt-3 text-[14px] font-medium" style={{ color: shade(serviceColor[s.slug], -0.45) }}>
                  {s.tools.join(', ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* AI */}
        <section id="ai" className="mt-10 scroll-mt-0 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <Cube c={color.ai} size={52} />
                <h2 className={h2 + ' mt-5'}>AI</h2>
              </div>
              <p className="max-w-[52ch] text-[18px] leading-[1.6]" style={{ color: muted }}>
                RAG applications, agentic workflows on AWS, models deployed and tracked in production, voice assistants and
                AI running on devices.
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {aiCapabilities.map((c) => (
                <article key={c.title} className="rounded-[16px] p-6 sm:p-7" style={{ background: '#FFF8E1' }}>
                  <h3 className="text-[21px] font-semibold">{c.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.6]" style={{ color: muted }}>
                    {c.text}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.tools.map((t) => (
                      <li key={t} className="rounded-full bg-white px-3 py-1 text-[13px] font-medium" style={{ color: '#7A5B00' }}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <h3 className="mt-20 text-[26px] font-semibold">AI projects</h3>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {aiProjects.map((p) => (
                <li key={p.title} className="rounded-[16px] border-2 border-[#F1F3FA] p-6">
                  <p className="text-[14px] font-medium tabular-nums" style={{ color: muted }}>
                    {p.year}
                  </p>
                  <h4 className="mt-1 text-[19px] font-semibold">{p.title}</h4>
                  <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: muted }}>
                    {p.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-20 sm:px-8">
          <h2 className={h2}>Experience</h2>
          <ol className="mt-12 border-l-2 border-[#DCE1F0]">
            {experience.map((e) => (
              <li key={e.period + e.title} className="relative pb-12 pl-8 last:pb-0 sm:grid sm:grid-cols-[150px_1fr] sm:gap-8">
                <span aria-hidden className="absolute -left-[13px] top-0.5">
                  <Cube c={color.print} size={24} />
                </span>
                <p className="text-[16px] font-semibold tabular-nums" style={{ color: muted }}>
                  {e.period}
                </p>
                <div>
                  <h3 className="text-[21px] font-semibold leading-snug max-sm:mt-1">{e.title}</h3>
                  <ul className="mt-3 max-w-[70ch] space-y-2">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[16px] leading-[1.6]" style={{ color: muted }}>
                        <span aria-hidden className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B8CFF]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Recently built */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>Other recent projects</h2>
            <Link href="/roadmap" className={'rounded-sm text-[16px] font-semibold underline underline-offset-4 ' + focusRing}>
              All {projectCount} projects
            </Link>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {recentProjects(projectCount)
              .filter((p) => categoryOf(p) !== 'ai')
              .slice(0, 6)
              .map((p) => {
              const c = categoryOf(p)
              return (
                <li key={p.title} className="flex items-start gap-4 rounded-[14px] bg-white px-5 py-4 shadow-[0_3px_0_#DCE1F0]">
                  <Cube c={catColor[c]} size={22} className="mt-0.5" />
                  <div>
                    <p className="text-[17px] font-semibold">{p.title}</p>
                    <p className="mt-0.5 text-[14px]" style={{ color: muted }}>
                      {p.year}, {categories[c].label}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Hardware, as a passion */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <h2 className={h2}>Hardware, as a passion</h2>
          <p className="mt-4 max-w-[56ch] text-[18px] leading-[1.55]" style={{ color: muted }}>
            Outside software I like building things I can hold: microcontrollers, IoT sensors and 3D-printed parts. Several
            of the projects above started there.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {passions.map((s) => (
              <article key={s.slug} id={s.slug} className="flex scroll-mt-8 gap-5 rounded-[16px] bg-white p-6 shadow-[0_3px_0_#DCE1F0]">
                <Cube c={serviceColor[s.slug]} size={36} />
                <div>
                  <h3 className="text-[20px] font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55]" style={{ color: muted }}>
                    {s.text}
                  </p>
                  <p className="mt-3 text-[14px] font-medium" style={{ color: shade(serviceColor[s.slug], -0.45) }}>
                    {s.tools.join(', ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tools */}
        <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
          <h2 className={h2}>Skills</h2>
          <dl className="mt-10 divide-y-2 divide-[#DCE1F0] border-y-2 border-[#DCE1F0]">
            {skills.map((g) => (
              <div key={g.label} className="grid gap-3 py-4 sm:grid-cols-[160px_1fr] sm:items-center">
                <dt className="text-[16px] font-semibold">{g.label}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-full bg-white px-3 py-1 text-[14px]" style={{ color: muted }}>
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <ContactBand />
      </main>
      <Footer />
    </>
  )
}
