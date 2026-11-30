import { motion } from 'framer-motion'
import { ArrowUpRight, Send } from 'lucide-react'
import RollText from './RollText'
import { EASE_OUT } from '../lib/motion'

const details = [
  { label: 'Email', value: 'telesphore91073@gmail.com', href: 'mailto:telesphore91073@gmail.com' },
  { label: 'Phone', value: '+250 785 043 355', href: 'tel:+250785043355' },
  { label: 'Location', value: 'Kigali, Rwanda' },
  { label: 'Response', value: 'Within 24 hours' },
]

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-border">
      <div className="footer-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-edge relative pb-8 pt-20 md:pt-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.a
            href="mailto:telesphore91073@gmail.com"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="group lg:col-span-9"
          >
            <h2 className="display text-[clamp(2.8rem,7vw,6.2rem)]">
              Have something
              <br />
              <em>in mind?</em>
            </h2>
          </motion.a>
          <div className="flex lg:col-span-3 lg:justify-end">
            <a href="mailto:telesphore91073@gmail.com" aria-label="Email Telesphore" className="group text-cyan">
              <ArrowUpRight
                size={96}
                strokeWidth={1.15}
                className="h-16 w-16 transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2 md:h-24 md:w-24"
              />
            </a>
          </div>
        </div>

        <p className="mt-8 max-w-md text-[#bbc5cd]">
          Tell me about your project and what you need help with. I read every message
          myself and reply with a clear next step.
        </p>
        <a
          href="mailto:telesphore91073@gmail.com"
          className="mt-6 inline-block border-b border-fg pb-1 text-[26px] tracking-tight transition-colors duration-300 hover:text-cyan"
        >
          telesphore91073@gmail.com
        </a>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <dl className="lg:col-span-5">
            {details.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4">
                <dt className="eyebrow">{d.label}</dt>
                <dd className="text-sm text-fg-soft">
                  {d.href ? (
                    <a href={d.href} className="transition-colors hover:text-cyan">{d.value}</a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-recaptcha="true"
            id="contact-form"
            className="lg:col-span-7"
          >
            <input type="hidden" name="form-name" value="contact" />
            <div className="grid gap-x-8 sm:grid-cols-2">
              <input name="name" required placeholder="Your name" className="input" />
              <input name="email" type="email" required placeholder="Your email" className="input" />
            </div>
            <input name="subject" required placeholder="Subject" className="input mt-2" />
            <textarea name="message" required placeholder="Tell me about the project" className="input mt-2 min-h-[140px] resize-none" />
            <div data-netlify-recaptcha="true" />
            <button type="submit" className="btn btn-blue mt-8">
              <RollText text="Send message" /> <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
