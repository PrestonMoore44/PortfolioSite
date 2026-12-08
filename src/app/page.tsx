import Image from "next/image";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import portrait from "@/assets/preston-moore.jpg";
import { credentials, projects, roles, site, skills, stats } from "@/content/site";

const pad = (value: number) => String(value).padStart(2, "0");

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="inline-block h-[0.8em] w-[0.8em]" fill="none">
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}

function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <p className="eyebrow">
            <span className="text-accent">{index}</span> / {label}
          </p>
          <h2 id={`${id}-title`} className="display mt-4 text-[clamp(2.25rem,6vw,4rem)]">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Header />

      <main id="main">
        <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-28">
          <div className="lg:flex lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-12">
            <Image
              src={portrait}
              alt="Portrait of Preston Moore II"
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 176px, 80px"
              className="hero-portrait mb-8 h-20 w-20 shrink-0 rounded-full border border-line object-cover grayscale contrast-[1.08] lg:mb-0 lg:h-44 lg:w-44"
            />
            <div>
              <h1>
                <span className="eyebrow flex items-start gap-2.5 leading-relaxed">
                  <span className="pulse mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>
                    {site.name} · {site.location}
                  </span>
                </span>
                <span className="display hero-title mt-6 block max-w-5xl">
                  Senior frontend engineer for <em className="text-accent">high-stakes</em> products.
                </span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                I&rsquo;m Preston. I lead frontend engineering for TPN+, the Motion Picture Association&rsquo;s security
                and compliance platform, where I design and ship AI review, QC workflows, and role-based access. Before
                that I built billing at Lindy, and I founded Breakout Alerts, a trading-signals platform.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full bg-accent px-6 py-3 text-center font-medium text-accent-ink transition-opacity hover:opacity-85"
                >
                  Get in touch
                </a>
                <a
                  href="#work"
                  className="rounded-full border border-line px-6 py-3 text-center font-medium transition-colors hover:border-fg"
                >
                  See selected work
                </a>
              </div>

            </div>
          </div>

          <Reveal className="mt-16 sm:mt-24">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.value} className="flex flex-col-reverse justify-end gap-2">
                  <dt className="max-w-[26ch] text-sm leading-snug text-muted">{stat.label}</dt>
                  <dd className="display text-[clamp(2.25rem,5vw,3.5rem)]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <Section id="work" index="01" label="Selected work" title="Things I designed, built, and shipped.">
          <ol className="border-b border-line">
            {projects.map((project, index) => (
              <li key={project.title} className="border-t border-line">
                <Reveal>
                  <article className="grid gap-x-8 gap-y-5 py-8 sm:py-10 lg:grid-cols-12">
                    <p className="font-mono text-xs text-muted lg:col-span-1 lg:pt-3">{pad(index + 1)}</p>
                    <div className="lg:col-span-4">
                      <h3 className="display text-3xl sm:text-4xl">{project.title}</h3>
                      <p className="mt-2 text-sm text-muted">{project.context}</p>
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline mt-3 inline-flex items-center gap-1.5 py-1.5 text-sm"
                        >
                          {project.linkLabel} <Arrow />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-lg leading-relaxed">{project.outcome}</p>
                      <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                        {project.tags.map((tag) => (
                          <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {project.shots && (
                      <div className="grid items-end gap-4 pt-4 lg:col-span-11 lg:col-start-2 lg:grid-cols-12 lg:gap-6">
                        <Image
                          src={project.shots.web.src}
                          alt={project.shots.web.alt}
                          placeholder="blur"
                          sizes="(min-width: 1024px) 660px, 100vw"
                          className="h-auto w-full rounded-xl border border-line lg:col-span-8"
                        />
                        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:gap-6">
                          {project.shots.phones.map((shot) => (
                            <Image
                              key={shot.alt}
                              src={shot.src}
                              alt={shot.alt}
                              placeholder="blur"
                              sizes="(min-width: 1024px) 160px, 45vw"
                              className="h-auto w-full rounded-[1.25rem] border border-line"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" index="02" label="Experience" title="Eight years, four teams.">
          <ol className="border-b border-line">
            {roles.map((role) => (
              <li key={role.company} className="border-t border-line">
                <Reveal>
                  <article className="grid gap-x-8 gap-y-4 py-8 sm:py-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted">{role.period}</p>
                      <p className="mt-1.5 text-sm text-muted">{role.location}</p>
                    </div>
                    <div className="lg:col-span-8">
                      <h3 className="display text-3xl sm:text-4xl">{role.company}</h3>
                      <p className="mt-2 text-accent">{role.title}</p>
                      <ul className="mt-5 space-y-3">
                        {role.points.map((point) => (
                          <li key={point} className="relative pl-5 leading-relaxed text-muted">
                            <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-line" aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" index="03" label="Skills" title="The toolkit.">
          <Reveal>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => (
                <div key={group.label}>
                  <h3 className="eyebrow border-b border-line pb-3">{group.label}</h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-16">
            <ul className="grid gap-4 sm:grid-cols-2">
              {credentials.map((credential) => (
                <li key={credential.title} className="rounded-2xl border border-line bg-surface p-6">
                  <p className="font-medium">{credential.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{credential.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        <Section id="contact" index="04" label="Contact" title="Let’s talk about what you’re building.">
          <Reveal>
            <a
              href={`mailto:${site.email}`}
              className="display link-underline inline-block break-words text-[clamp(1.6rem,6vw,4rem)]"
            >
              {site.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {[
                { label: "LinkedIn", href: site.linkedin },
                { label: "GitHub", href: site.github },
                { label: "Résumé (PDF)", href: site.resume },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 py-1"
                  >
                    {link.label} <Arrow />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="font-mono text-xs">Next.js · TypeScript · Tailwind · Vercel</p>
        </div>
      </footer>
    </>
  );
}
