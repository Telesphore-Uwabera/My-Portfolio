import { motion } from 'framer-motion'
import { ArrowUpRight, Send } from 'lucide-react'

const details = [
  { label: 'Email', value: 'telesphore91073@gmail.com', href: 'mailto:telesphore91073@gmail.com' },
  { label: 'Phone', value: '+250 785 043 355', href: 'tel:+250785043355' },
  { label: 'Location', value: 'Kigali, Rwanda' },
  { label: 'Response', value: 'Within 24 hours' },
]

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border">
      <div className="container-x pb-20 pt-20 md:pb-28 md:pt-24">
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">$ contact --open</span>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="lg:col-span-9"
          >
            <h2 className="display text-[clamp(2.35rem,7.4vw,6.4rem)] leading-[0.95]">
              Have something
              <br />
              <em>in mind?</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-fg-soft">
              Tell me about your project and what you need help with. I read every message
              myself and reply with a clear next step.
            </p>
          </motion.div>

          <div className="flex lg:col-span-3 lg:justify-end">
            <a
              href="mailto:telesphore91073@gmail.com"
              aria-label="Email Telesphore"
              className="group inline-flex h-24 w-24 items-center justify-center border border-border-strong transition-colors duration-500 hover:border-fg hover:bg-fg hover:text-bg md:h-28 md:w-28"
            >
              <ArrowUpRight size={38} strokeWidth={1} className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </div>
        </div>

        <motion.a
          href="mailto:telesphore91073@gmail.com"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          className="mt-10 inline-block border-b border-fg pb-1 text-xl tracking-tight transition-colors duration-300 hover:text-fg-soft md:text-3xl"
        >
          telesphore91073@gmail.com
        </motion.a>

        <div className="mt-16 grid gap-14 border-t border-border pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Details</p>
            <dl className="mt-6">
              {details.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">{d.label}</dt>
                  <dd className="text-sm text-fg-soft">
                    {d.href ? (
                      <a href={d.href} className="transition-colors hover:text-fg">{d.value}</a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 font-mono text-[10px] leading-relaxed text-fg-muted">
              $ contact --open
              <br />
              → reply within 24h · Kigali (CAT)
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">Project form</p>
            <motion.form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-recaptcha="true"
              id="contact-form"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              <div className="grid gap-x-8 sm:grid-cols-2">
                <input name="name" required placeholder="Your name" className="input" />
                <input name="email" type="email" required placeholder="Your email" className="input" />
              </div>
              <input name="subject" required placeholder="Subject" className="input mt-2" />
              <textarea name="message" required placeholder="Tell me about the project" className="input mt-2 min-h-[140px] resize-none" />
              <div data-netlify-recaptcha="true" />
              <button type="submit" className="btn btn-primary mt-8">
                Send message <Send size={13} />
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  )
}
