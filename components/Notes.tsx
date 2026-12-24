import Reveal from "./Reveal";
import { education, languages } from "@/lib/data";

export default function Notes() {
  return (
    <section id="education" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-20">
        <Reveal>
          {/* <p className="label-tag">Education &amp; languages</p> */}
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-paper sm:text-4xl">
            Education &amp; languages
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="label-tag mb-3">EDUCATION</p>
              <div className="border-l-2 border-copper pl-5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-paper">
                  {education.degree}
                </h3>
                <p className="mt-1 font-mono text-xs text-paper-dim">
                  {education.school}, {education.location}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {education.years}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <p className="label-tag mb-3">LANGUAGES</p>
              <div className="border-l-2 border-cyan pl-5">
                <ul className="space-y-2">
                  {languages.map((lang) => (
                    <li key={lang.name} className="flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-display)] text-base font-semibold text-paper">
                        {lang.name}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
