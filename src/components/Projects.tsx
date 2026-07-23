import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1080px] px-7 pb-[30px] pt-[110px]">
      <div className="mb-9 flex items-baseline justify-between gap-4">
        <span className="font-mono text-[13px] tracking-[2px] text-accent">01 / PROJECTS</span>
        <span className="font-mono text-xs text-muted">selected works 2026</span>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[22px]">
        {projects.map((project) => {
          const external = project.href.startsWith('http')
          return (
          <a
            key={project.id}
            href={project.href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="group block overflow-hidden rounded-[18px] border border-line bg-card transition-all duration-300 hover:-translate-y-[6px] hover:border-accent hover:shadow-[0_18px_44px_var(--glow)] focus-visible:-translate-y-[6px] focus-visible:border-accent focus-visible:shadow-[0_18px_44px_var(--glow)] focus-visible:outline-none"
          >
            <div className="relative h-[250px] overflow-hidden">
              {project.video ? (
                <video
                  src={project.video}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-end bg-gradient-to-br ${project.gradient} p-5`}
                >
                  <span className="font-mono text-xs uppercase tracking-[2px] text-white/70">
                    {project.title}
                  </span>
                </div>
              )}

              {project.description && (
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/85 to-black/60 p-5 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="line-clamp-6 translate-y-2 text-[13px] leading-relaxed text-white/90 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                    {project.description}
                  </p>
                  <span className="mt-3 inline-flex translate-y-2 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[1.5px] text-accent transition-transform delay-[40ms] duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                    {external ? 'Visit site' : 'Get in touch'}
                    <span aria-hidden="true">{external ? '↗' : '→'}</span>
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-baseline justify-between gap-3 px-5 py-[18px]">
              <div className="flex flex-col gap-1">
                <span className="text-[18px] font-semibold">{project.title}</span>
                <span className="font-mono text-xs text-muted">{project.meta}</span>
              </div>
              <span className="font-mono text-xs text-muted">{project.year}</span>
            </div>
          </a>
          )
        })}
      </div>
    </section>
  )
}
