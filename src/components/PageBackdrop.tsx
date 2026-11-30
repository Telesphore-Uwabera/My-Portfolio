export default function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="backdrop-grid absolute inset-0 opacity-70" />
      <div className="ambient-glow absolute inset-x-0 top-0 h-[70vh]" />
      <div className="ambient-glow-bottom absolute inset-x-0 bottom-0 h-[45vh]" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
