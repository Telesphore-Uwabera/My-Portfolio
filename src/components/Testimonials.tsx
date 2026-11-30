import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader'

const reviews = [
  {
    quote: 'A great collaboration. Exceptionally responsive, delivered the day after the briefing and spot on first time. Highly recommended!',
    author: 'Thibaut-Maëns RABIER',
    role: 'Founder & Creative Director · PHOQ.tv',
  },
  {
    quote: 'Telesphore turned our rough idea into a polished, fast product. Clear communication and clean code throughout.',
    author: 'Client Partner',
    role: 'Startup Founder',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  return (
    <section id="testimonials" className="section">
      <div className="container-x max-w-4xl">
        <SectionHeader eyebrow="06 / collaborations" title="In their words." />
        <div className="mt-12 min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl font-display leading-snug"
            >
              “{reviews[i].quote}”
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-8 flex items-center justify-between">
            <div>
              <div className="font-medium">{reviews[i].author}</div>
              <div className="text-sm text-fg-soft">{reviews[i].role}</div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setI((i - 1 + reviews.length) % reviews.length)} aria-label="Previous review" className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border hover:bg-bg-soft transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setI((i + 1) % reviews.length)} aria-label="Next review" className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border hover:bg-bg-soft transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
