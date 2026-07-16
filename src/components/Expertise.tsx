import { expertise } from '../data'

export default function Expertise() {
  return (
    <section className="mx-auto max-w-[1080px] px-7 pb-[30px] pt-[110px]">
      <span className="font-mono text-[13px] tracking-[2px] text-accent">03 / EXPERTISE</span>
      <div className="mt-[34px] grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-[18px]">
        {expertise.map((item) => (
          <div
            key={item.index}
            className="rounded-2xl border border-line bg-card px-6 py-[26px] transition-all duration-300 hover:-translate-y-[5px] hover:border-accent"
          >
            <span className="font-mono text-xs text-accent">{item.index}</span>
            <h3 className="mb-2 mt-3 text-[19px] font-semibold">{item.title}</h3>
            <p className="m-0 text-sm leading-[1.6] text-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
