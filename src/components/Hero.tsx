import profilePhoto from '../assets/Tariq.jpeg'

const floatingTags = [
  {
    label: 'real-time',
    className:
      'top-[-6px] left-[-92px] rotate-[-8deg] border-line text-muted [animation-duration:5s]',
  },
  {
    label: 'code',
    className:
      'top-[44px] right-[-84px] rotate-[7deg] border-accent text-accent [animation-duration:7s] [animation-delay:.6s]',
  },
  {
    label: 'full-stack',
    className:
      'bottom-[-14px] left-[-70px] rotate-[5deg] border-line text-muted [animation-duration:6s] [animation-delay:1.2s]',
  },
]

export default function Hero() {
  return (
    <header
      id="top"
      className="relative grid min-h-[calc(100vh-66px)] place-items-center overflow-hidden px-6 py-12"
    >
      {/* Dotted grid backdrop, masked to fade at the edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
        }}
      />
      {/* Warm glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[720px] -translate-x-1/2"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />

      <div className="relative flex animate-fadeUp flex-col items-center gap-[26px] text-center">
        <div className="relative">
          <img
            src={profilePhoto}
            alt="Tariq"
            className="h-32 w-32 animate-floaty rounded-full border-[3px] border-accent object-cover shadow-[0_0_44px_var(--glow)]"
          />
          {floatingTags.map((tag) => (
            <span
              key={tag.label}
              className={`absolute animate-floaty rounded-full border bg-card px-[13px] py-[7px] font-mono text-xs ${tag.className}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <h1 className="m-0 text-[clamp(46px,7vw,86px)] font-bold leading-[1.02] tracking-[-2.5px] text-balance">
          Hi, I'm Tariq<span className="text-accent">.</span>
          <br />
          <span className="bg-gradient-to-r from-accent to-[#FFB03A] bg-clip-text text-transparent">
            Full-Stack. Real-time.
          </span>
        </h1>

        <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-muted text-pretty">
          Full-stack engineer building real-time collaborative products — most recently SyncScript,
          live technical interviews on a single link. Based in Agadir, Morocco.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#contact"
            className="rounded-full bg-accent px-[30px] py-[15px] text-[15px] font-semibold text-accent-ink transition-transform duration-[250ms] hover:-translate-y-[3px] hover:scale-[1.03] hover:shadow-[0_12px_32px_var(--glow)]"
          >
            Book a call
          </a>
          <a
            href="#projects"
            className="rounded-full border border-line px-[30px] py-[15px] text-[15px] font-medium transition-colors duration-[250ms] hover:border-accent"
          >
            See projects ↓
          </a>
        </div>
      </div>
    </header>
  )
}
