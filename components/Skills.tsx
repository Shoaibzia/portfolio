import Reveal from "./Reveal";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="label-tag">Skills</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-paper sm:text-4xl">
            Materials &amp; specification
          </h2>
          <p className="mt-3 max-w-xl text-sm text-paper-dim">
            The tools, languages, and frameworks called out in every build,
            grouped the way a schedule groups materials by type.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.code} delay={i * 60}>
              <div className="h-full bg-ink-800 p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-copper">
                    {group.code}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-paper">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-mono text-[13px] text-paper-dim"
                    >
                      <span className="h-1 w-1 shrink-0 bg-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
