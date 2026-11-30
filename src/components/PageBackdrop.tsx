export default function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="col-grid absolute inset-0" />
      <div className="grain absolute -inset-[20%]" />
    </div>
  )
}
