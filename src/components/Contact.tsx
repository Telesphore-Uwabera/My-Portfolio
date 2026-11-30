import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const leftY = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <section id="contact" ref={ref} className="section min-h-screen flex items-center relative overflow-hidden">
      <div className="container-x w-full">
        <div className="flex items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-full border border-border bg-bg-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Available for hire
          </span>
          <span className="font-mono text-xs text-fg-muted">$ contact --open</span>
        </div>
        <SectionHeader eyebrow="07 / contact" title="Have something in mind?" subtitle="Tell me about your project and what you need help with." />
        <a href="mailto:telesphore91073@gmail.com" className="block font-display text-3xl md:text-5xl mt-8 hover:italic hover:font-serif transition-all">telesphore91073@gmail.com</a>

        <div className="grid lg:grid-cols-2 gap-8 items-center mt-12">
          <motion.div style={{ y: leftY }} className="space-y-4">
            <a href="mailto:telesphore91073@gmail.com" className="card p-5 flex items-center gap-4 hover:border-border-strong">
              <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border shrink-0">
                <Mail size={18} />
              </span>
              <div>
                <div className="text-xs font-mono text-fg-muted uppercase tracking-wider">Email</div>
                <div className="font-medium">telesphore91073@gmail.com</div>
              </div>
            </a>
            <a href="tel:+250785043355" className="card p-5 flex items-center gap-4 hover:border-border-strong">
              <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border shrink-0">
                <Phone size={18} />
              </span>
              <div>
                <div className="text-xs font-mono text-fg-muted uppercase tracking-wider">Phone</div>
                <div className="font-medium">+250 785 043 355</div>
              </div>
            </a>
            <div className="card p-5 flex items-center gap-4">
              <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border shrink-0">
                <MapPin size={18} />
              </span>
              <div>
                <div className="text-xs font-mono text-fg-muted uppercase tracking-wider">Location</div>
                <div className="font-medium">Kigali, Rwanda</div>
              </div>
            </div>

            <div className="card overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d4729.91392973596!2d30.165275574967044!3d-1.9710710980110935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwNTgnMTUuOSJTIDMwwrAxMCcwNC4zIkU!5e1!3m2!1sen!2srw!4v1761172180217!5m2!1sen!2srw"
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
                title="Kigali, Rwanda"
              />
            </div>
          </motion.div>

          <div className="lg:sticky lg:top-24">
            <motion.form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-recaptcha="true"
              id="contact-form"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
              className="card p-6 pb-2 space-y-4 flex flex-col justify-center min-h-[420px]"
            >
              <input type="hidden" name="form-name" value="contact" />
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" required placeholder="Your Name" className="input" />
                <input name="email" type="email" required placeholder="Your Email" className="input" />
              </div>
              <input name="subject" required placeholder="Subject" className="input" />
              <textarea name="message" required placeholder="Message" className="input resize-none flex-1 min-h-[160px]" />
              <div data-netlify-recaptcha="true" />
              <button type="submit" className="btn btn-primary w-full justify-center">
                <Send size={16} /> Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  )
}
