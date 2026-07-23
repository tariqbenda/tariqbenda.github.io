import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1080px] px-7 pb-[30px] pt-[110px]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-12">
        <div>
          <span className="font-mono text-[13px] tracking-[2px] text-accent">02 / EXPERIENCE</span>
          <h2 className="mb-3.5 mt-4 text-[clamp(30px,3.6vw,42px)] font-bold tracking-[-1.2px]">
            Work &amp; training
          </h2>
          <p className="m-0 max-w-[360px] text-[15px] leading-[1.7] text-muted text-pretty">
            Production collaborative SaaS, on top of a peer-driven engineering school — both spent
            shipping working software.
          </p>
        </div>

        <div>
          {experience.map((item, i) => (
            <div
              key={item.role}
              className={`grid grid-cols-[96px_1fr] gap-x-5 gap-y-1.5 border-t border-line py-[22px] ${
                i === experience.length - 1 ? 'border-b' : ''
              }`}
            >
              <span
                className={`pt-1 font-mono text-xs ${item.current ? 'text-accent' : 'text-muted'}`}
              >
                {item.period}
              </span>
              <div className="flex flex-col gap-[5px]">
                <span className="text-[18px] font-semibold">{item.role}</span>
                <span className="text-sm leading-[1.6] text-muted">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
