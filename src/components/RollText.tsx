import { useFinePointer, usePrefersReducedMotion } from '../lib/motion'

export default function RollText({ text }: { text: string }) {
  const reduce = usePrefersReducedMotion()
  const fine = useFinePointer()
  if (reduce || !fine) return <>{text}</>

  const chars = Array.from(text).slice(0, 40)
  const face = (copy: boolean) => (
    <span aria-hidden="true">
      {chars.map((c, i) => (
        <i key={`${copy ? 'b' : 'a'}-${i}`} style={{ transitionDelay: `${Math.min(i, 16) * 18}ms` }}>
          {c === ' ' ? '\u00a0' : c}
        </i>
      ))}
    </span>
  )

  return (
    <span className="roll" aria-label={text}>
      {face(false)}
      {face(true)}
    </span>
  )
}
