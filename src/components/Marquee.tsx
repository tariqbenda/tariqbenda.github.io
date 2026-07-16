import { marqueeItems } from '../data'

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <span
      aria-hidden={ariaHidden || undefined}
      className="px-0 text-[17px] font-semibold uppercase tracking-[2.5px]"
    >
      {marqueeItems.map((item) => (
        <span key={item}>
          {item}
          {'  '}✦{'  '}
        </span>
      ))}
    </span>
  )
}

export default function Marquee() {
  return (
    <div className="overflow-hidden whitespace-nowrap bg-accent py-[15px] text-accent-ink shadow-[0_10px_40px_var(--glow)] [transform:rotate(-1.4deg)_scale(1.03)]">
      <div className="inline-flex animate-mq">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  )
}
