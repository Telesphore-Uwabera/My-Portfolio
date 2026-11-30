import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { scrollToHash, usePrefersReducedMotion } from '../lib/motion'

type NavApi = { go: (hash: string) => void }

const NavContext = createContext<NavApi>({
  go: (hash) => scrollToHash(hash),
})

export function useSiteNav() {
  return useContext(NavContext)
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const reduce = usePrefersReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle')

  const go = useCallback(
    (hash: string) => {
      const narrow = window.innerWidth <= 800
      if (reduce || narrow || phase !== 'idle') {
        scrollToHash(hash)
        return
      }
      setPhase('cover')
      window.setTimeout(() => {
        scrollToHash(hash)
        setPhase('reveal')
        window.setTimeout(() => setPhase('idle'), 820)
      }, 640)
    },
    [phase, reduce],
  )

  return (
    <NavContext.Provider value={{ go }}>
      {children}
      {phase !== 'idle' && (
        <div className={`page-transition ${phase === 'reveal' ? 'is-reveal' : ''}`} aria-hidden="true">
          <img src="/images/UTLogo-transparent.webp" alt="" className="trans-logo" />
          <div className="trans-tiles">
            {Array.from({ length: 14 }, (_, i) => {
              const delay = phase === 'reveal' ? Math.abs(i - 6.5) * 32 : i * 16
              return <span key={i} className="trans-tile" style={{ animationDelay: `${delay}ms` }} />
            })}
          </div>
        </div>
      )}
    </NavContext.Provider>
  )
}
