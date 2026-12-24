import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${profile.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-20">
        <Reveal>
          {/* <p className="label-tag">SHEET 05 / APPROVAL STAMP</p> */}
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-paper sm:text-4xl">
            Let&apos;s build something that holds up
          </h2>
          <p className="mt-3 max-w-xl text-sm text-paper-dim">
            Open to Next.js, frontend and full-stack roles, remote or in
            Pakistan, as well as contract work. Reach out directly.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="sheet mt-10 p-8">
            <span className="tick-tl" />
            <span className="tick-br" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <a href={`mailto:${profile.email}`} className="group">
                <p className="label-tag">Email</p>
                <p className="mt-1 font-mono text-sm text-paper transition-colors group-hover:text-copper">
                  {profile.email}
                </p>
              </a>
              <a href={phoneHref} className="group">
                <p className="label-tag">Phone</p>
                <p className="mt-1 font-mono text-sm text-paper transition-colors group-hover:text-copper">
                  {profile.phone}
                </p>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <p className="label-tag">LinkedIn</p>
                <p className="mt-1 break-all font-mono text-sm text-paper transition-colors group-hover:text-copper">
                  {profile.linkedin}
                </p>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <p className="label-tag">GitHub</p>
                <p className="mt-1 break-all font-mono text-sm text-paper transition-colors group-hover:text-copper">
                  {profile.github}
                </p>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js · {profile.location}</p>
        </div>
      </div>
    </section>
  );
}
