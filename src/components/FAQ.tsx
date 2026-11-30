import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader'

const faqs = [
  { q: 'Can you help people find my business in Rwanda?', a: 'Yes. I can build a mobile site or booking app so people who find you can take the next step, with SEO and local search in mind.' },
  { q: 'Can our product team work directly with you?', a: 'Yes. Work directly with me on website design and development, SEO, custom web apps or the design and implementation of an advanced system.' },
  { q: 'Can we start with our existing website?', a: 'Yes. Send me the link and one thing you want customers to find or do more easily. I will review the site and recommend a focused improvement or a rebuild.' },
  { q: 'When will we know the price and timeline?', a: 'After a short conversation, I propose a scope, price and delivery schedule for you to review. A typical website takes four to eight weeks.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="section bg-bg-soft">
      <div className="container-x max-w-3xl">
        <SectionHeader eyebrow="06 // faq" title="Before we get started." />
        <div className="mt-12 divide-y divide-border border-t border-b border-border">
          {faqs.map((f, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-medium">{f.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-fg-soft text-sm leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
