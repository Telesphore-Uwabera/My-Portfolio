const clients = [
  'MediConnect',
  'Kigali Safety OSH Training Center',
  'Ark Design',
  'SYPE Ministry',
  'VESCO Water Materials Supply',
  'TeleTech Solutions Ltd',
  'Muhizi Construction & Design',
  'House of Genius',
  'Mpano Courier & Relocation Services',
  'e-Cunga Portal',
  'T&W Quantus LTD',
  'FitMed',
]

export default function LogoMarquee() {
  const row = [...clients, ...clients]
  return (
    <div className="border-t border-border py-9">
      <div className="marquee-mask overflow-hidden">
        <div
          className="flex w-max items-center whitespace-nowrap"
          style={{ animation: 'clients-scroll 55s linear infinite' }}
        >
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              aria-hidden={i >= clients.length}
              className={`mx-[35px] shrink-0 text-lg text-fg opacity-40 transition-opacity duration-300 hover:opacity-100 md:text-xl ${
                i % 3 === 0
                  ? 'font-serif italic tracking-tight'
                  : i % 3 === 1
                    ? 'font-display font-semibold uppercase tracking-tight'
                    : 'font-display font-medium uppercase tracking-[0.12em]'
              }`}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
