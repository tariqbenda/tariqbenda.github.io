import { stack } from '../data'

export default function Stack() {
  return (
    <section className="mx-auto max-w-[1080px] px-7 pb-10 pt-[110px]">
      <span className="font-mono text-[13px] tracking-[2px] text-accent">04 / STACK</span>
      <div className="mt-[34px] flex flex-wrap gap-3">
        {stack.map((tool) => (
          <span
            key={tool}
            className="cursor-default rounded-full border border-line px-[18px] py-[11px] font-mono text-[13px] transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  )
}
