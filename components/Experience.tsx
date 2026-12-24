import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-20">
        <Reveal>
          <p className="label-tag">Experience</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-paper sm:text-4xl">
            Where I&apos;ve worked
          </h2>
          <p className="mt-3 max-w-xl text-sm text-paper-dim">
            Four years at a web development agency, building for clients in the
            US and Europe.
          </p>
        </Reveal>

        <div className="mt-10 border border-line">
          {/* header row */}
          <div className="hidden grid-cols-[64px_180px_1fr_1fr] gap-4 border-b border-line bg-ink-700 px-6 py-3 sm:grid">
            <span className="label-tag">Rev</span>
            <span className="label-tag">Date</span>
            <span className="label-tag">Role / Organization</span>
            <span className="label-tag">Description</span>
          </div>

          {experience.map((item, i) => (
            <Reveal key={item.rev} delay={i * 80}>
              <div className="grid grid-cols-1 gap-3 border-b border-line px-6 py-6 last:border-none sm:grid-cols-[64px_180px_1fr_1fr] sm:gap-4">
                <div className="flex items-start">
                  <span className="border border-copper/50 px-2 py-0.5 font-mono text-xs text-copper">
                    {item.rev}
                  </span>
                </div>
                <div className="font-mono text-xs text-muted">
                  {item.date}
                  <div className="mt-1 text-paper-dim">{item.location}</div>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-paper">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs italic text-cyan">
                    {item.org}
                  </p>
                </div>
                <ul className="space-y-2">
                  {item.description.map((line, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2 text-[13px] leading-relaxed text-paper-dim"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-copper" />
                      {line}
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
