import { contactEmail, openToWork, socials } from '../data'

function SpinningBadge() {
  return (
    <div className="pointer-events-none absolute right-[6%] top-[-56px] h-[116px] w-[116px]">
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spinz">
        <defs>
          <path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text className="font-mono text-[10.5px] tracking-[2.5px] [fill:var(--accent)]">
          <textPath href="#badge-circle">OPEN TO WORK ✦ LET'S TALK ✦ </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[22px] text-accent">↗</span>
    </div>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1080px] overflow-visible px-7 pb-10 pt-[130px] text-center"
    >
      <span className="font-mono text-[13px] tracking-[2px] text-accent">05 / CONTACT</span>

      <div className="relative mt-[26px]">
        <h2 className="m-0 text-[clamp(58px,10.5vw,140px)] font-bold leading-[.95] tracking-[-3px] text-balance">
          LET'S WORK
          <br />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--text)]">TOGETHER</span>
        </h2>
        {openToWork && <SpinningBadge />}
      </div>

      <a
        href={`mailto:${contactEmail}`}
        className="mt-11 inline-block border-b-2 border-accent pb-1 text-[clamp(19px,2.6vw,26px)] font-medium transition-colors hover:text-accent"
      >
        {contactEmail}
      </a>

      <div className="mt-9 flex justify-center gap-[26px] font-mono text-[13px] tracking-[1px]">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            {social.label}
          </a>
        ))}
      </div>

      <div className="mt-[90px] flex flex-wrap justify-between gap-3 border-t border-line pt-[22px] font-mono text-xs text-muted">
        <span>© 2026 Tariq Bendallah</span>
        <span>Agadir, Morocco · Remote</span>
      </div>
    </section>
  )
}
