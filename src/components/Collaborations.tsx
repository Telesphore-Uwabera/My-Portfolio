import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'

const stats = [
  ['65', 'Happy clients'],
  ['40', 'Projects completed'],
  ['05', 'Companies'],
]

const services = [
  'Software development',
  'Web development',
  'Mobile development',
  'Cloud & DevOps',
  'Product & design',
  'Graphic design',
]

export default function Collaborations() {
  return (
    <section id="collaborations" className="section border-t border-border">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="06 / collaborations"
              title={<>In good <em>company.</em></>}
              subtitle="Most of the work on this site was delivered together with TeleTech Solutions Ltd, a software, web and cloud company based in Kanombe, Kigali."
            />

            <p className="mt-6 max-w-xl leading-relaxed text-fg-soft">
              TeleTech builds software applications, mobile apps, websites and visual
              identities for clients in Rwanda and abroad. Their team combines technical
              expertise with a client-first approach — discovery, planning, execution and
              delivery.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-border py-7">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <dt className="display text-[clamp(2rem,4vw,3rem)]">{value}</dt>
                  <dd className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">{label}</dd>
                </div>
              ))}
            </dl>

            <a
              href="https://www.teletechrwanda.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-8"
            >
              teletechrwanda.com <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-border p-7 md:p-9">
              <img
                src="/images/logos/clean/teletech.webp"
                alt="TeleTech Solutions Ltd"
                className="logo-img h-16 w-auto max-w-full object-contain"
                loading="lazy"
              />
              <p className="mt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-fg-muted">
                Kanombe, Kigali · Rwanda
                <br />
                Software, web &amp; cloud services
                <br />
                Operating for 2+ years
              </p>

              <div className="mt-6 space-y-2 border-t border-border pt-5 font-mono text-[10px] text-fg-soft">
                <a href="mailto:info@teletechrwanda.com" className="block transition-colors hover:text-fg">info@teletechrwanda.com</a>
                <a href="tel:+250785043355" className="block transition-colors hover:text-fg">(+250) 785 043 355</a>
              </div>

              <ul className="mt-8 border-t border-border">
                {services.map((s, i) => (
                  <li key={s} className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                    <span className="text-sm text-fg-soft">{s}</span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-fg-muted">0{i + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
