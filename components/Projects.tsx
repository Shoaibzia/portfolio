import Reveal from "./Reveal";
import { projects } from "@/lib/data";

function ProjectName({
  name,
  url,
  className,
}: {
  name: string;
  url?: string;
  className: string;
}) {
  if (!url) return <span className={className}>{name}</span>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} transition-colors hover:text-copper`}
    >
      {name} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="label-tag">Projects</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-paper sm:text-4xl">
            Selected drawings
          </h2>
          <p className="mt-3 max-w-xl text-sm text-paper-dim">
            {projects.length} builds pulled from the set. Each one a different
            structure, same attention to load-bearing detail.
          </p>
        </Reveal>

        {/* Key project */}
        <div className="mt-10 grid gap-6">
          {featured.map((project) => (
            <Reveal key={project.sheet}>
              <article className="sheet h-full p-6">
                <span className="tick-tl" />
                <span className="tick-br" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-copper">
                      {project.sheet}
                    </span>
                    <span className="border border-copper/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-copper">
                      KEY PROJECT
                    </span>
                  </div>
                  <span className="label-tag">{project.category}</span>
                </div>
                <h3 className="mt-3">
                  <ProjectName
                    name={project.name}
                    url={project.url}
                    className="font-[family-name:var(--font-display)] text-xl font-semibold text-paper"
                  />
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-paper-dim">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="border border-line-soft px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Index of all other projects */}
        <div className="mt-6 border border-line">
          <div className="hidden grid-cols-[72px_1.3fr_1fr_1.6fr] gap-4 border-b border-line bg-ink-700 px-6 py-3 sm:grid">
            <span className="label-tag">Sheet</span>
            <span className="label-tag">Project</span>
            <span className="label-tag">Type</span>
            <span className="label-tag">Stack</span>
          </div>

          {rest.map((project, i) => (
            <Reveal
              key={project.sheet}
              delay={i * 40}
              className="border-b border-line last:border-none"
            >
              <div className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-[72px_1.3fr_1fr_1.6fr] sm:gap-4">
                <span className="font-mono text-xs text-copper">
                  {project.sheet}
                </span>
                <div>
                  <ProjectName
                    name={project.name}
                    url={project.url}
                    className="font-[family-name:var(--font-display)] text-base font-semibold text-paper"
                  />
                  {project.description && (
                    <p className="mt-1 text-[13px] leading-relaxed text-paper-dim">
                      {project.description}
                    </p>
                  )}
                </div>
                <span className="font-mono text-xs text-muted">
                  {project.category}
                </span>
                <div className="flex flex-wrap content-start gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="border border-line-soft px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
