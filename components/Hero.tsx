import { profile } from "@/lib/data";
import SchematicDiagram from "./SchematicDiagram";

export default function Hero() {
  return (
    <section id="top" className="relative border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <p className="label-tag mb-4">GUJRAT, PAKISTAN</p>
            <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-6xl">
              Muhammad Shoaib Zia
            </h1>
            <p className="mt-3 font-mono text-sm tracking-wide text-copper sm:text-base">
              {profile.role}
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-paper-dim sm:text-base">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="border border-copper bg-copper px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-ink-900 transition-opacity hover:opacity-90"
              >
                GET IN TOUCH
              </a>
              <a
                href="/shoaibZiaFullStack.pdf"
                download="Shoaib_Zia_CV.pdf"
                className="border border-line px-5 py-2.5 font-mono text-xs tracking-wider text-paper transition-colors hover:border-copper hover:text-copper"
              >
                DOWNLOAD RESUME ↓
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {profile.stack.map((s) => (
                <span
                  key={s}
                  className="border border-line-soft px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <SchematicDiagram />
          </div>
        </div>
      </div>

      {/* Title block strip */}
      {/* <div className="mt-14 border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-line border-l border-r border-line sm:grid-cols-4">
          {[
            { label: "DRAWN BY", value: "M. S. Zia" },
            { label: "SCALE", value: "1 : 1" },
            { label: "SHEET", value: "00 OF 05" },
            { label: "LOCATION", value: profile.location },
          ].map((item) => (
            <div key={item.label} className="px-5 py-3">
              <p className="label-tag">{item.label}</p>
              <p className="mt-1 truncate font-mono text-xs text-paper-dim">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
