import { ArrowDownRight, ArrowUpRight, MapPin, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { achievements } from '../data/achievements.ts'
import { certifications } from '../data/certifications.ts'
import { education } from '../data/education.ts'
import { experience } from '../data/experience.ts'
import { profile } from '../data/profile.ts'
import { projects } from '../data/projects.ts'
import { skillGroups } from '../data/skills.ts'
import { socialLinks } from '../data/socialLinks.ts'
import { formatPeriod } from '../lib/format.ts'
import { BrandIcon } from '../components/icons/BrandIcons.tsx'
import { Footer } from '../components/layout/Footer.tsx'
import { Navbar } from '../components/layout/Navbar.tsx'
import { ProjectVisual } from '../components/projects/ProjectVisual.tsx'
import { Badge } from '../components/ui/Badge.tsx'
import { Section } from '../components/ui/Section.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { buttonPrimary, buttonSecondary, focusRing, panel } from '../components/ui/classes.ts'

export function HomePage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <section
          id="home"
          aria-labelledby="home-heading"
          className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="max-w-4xl">
            <p className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              {profile.location}
            </p>
            <h1
              id="home-heading"
              className="font-serif text-5xl leading-[1.05] tracking-tight text-white sm:text-7xl"
            >
              Building thoughtful
              <span className="block text-blue-300">AI-powered solutions.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
              I&apos;m {profile.name}, {profile.title.toLowerCase()} focused on{' '}
              {profile.focus.toLowerCase()}.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={{ pathname: '/', hash: '#projects' }} className={buttonPrimary}>
                Explore projects
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={`mailto:${profile.email}`} className={buttonSecondary}>
                Get in touch
                <MoveUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white ${focusRing}`}
                  >
                    <BrandIcon platform={link.platform} className="size-4" />
                    {link.platform}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#about"
            className={`mt-16 inline-flex w-fit items-center gap-2 text-xs tracking-[0.18em] text-zinc-500 uppercase ${focusRing}`}
          >
            Scroll to explore
            <span className="h-px w-10 bg-white/20" aria-hidden="true" />
          </a>
        </section>

        <Section id="about">
          <SectionHeading
            id="about"
            index="01 / ABOUT"
            title="Curious by nature, practical by design."
            lede={profile.summary}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className={`${panel} p-6`}>
              <p className="text-sm text-zinc-500">Current focus</p>
              <p className="mt-3 text-lg text-white">{profile.focus}</p>
            </div>
            <div className={`${panel} p-6`}>
              <p className="text-sm text-zinc-500">Based in</p>
              <p className="mt-3 text-lg text-white">{profile.location}</p>
            </div>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className={`${panel} p-6 transition-colors hover:border-white/20 ${focusRing}`}
            >
              <p className="text-sm text-zinc-500">Resume</p>
              <p className="mt-3 inline-flex items-center gap-2 text-lg text-white">
                View my resume
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </p>
            </a>
          </div>
        </Section>

        <Section id="projects">
          <SectionHeading
            id="projects"
            index="02 / SELECTED WORK"
            title="Projects"
            lede="A selection of machine learning, generative AI, and web development projects."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.slug}
                className={`${panel} overflow-hidden p-4 sm:p-5`}
              >
                <ProjectVisual
                  title={project.title}
                  category={project.category}
                  image={project.images[0]}
                  className="h-52"
                />
                <div className="px-1 pb-1 pt-5">
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="accent">{project.category}</Badge>
                    <Badge>{project.projectType}</Badge>
                  </div>
                  <h3 className="mt-4 text-xl font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  {project.period ? (
                    <p className="mt-1 text-sm text-zinc-500">
                      {formatPeriod(project.period)}
                    </p>
                  ) : null}
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                    {project.description ??
                      project.features[0] ??
                      'Project details and implementation notes.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                      <Badge key={technology}>{technology}</Badge>
                    ))}
                    {project.technologies.length > 4 ? (
                      <Badge>+{project.technologies.length - 4}</Badge>
                    ) : null}
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-300 hover:text-blue-200 ${focusRing}`}
                  >
                    View project
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills">
          <SectionHeading
            id="skills"
            index="03 / TOOLKIT"
            title="Skills"
            lede="Tools and foundations I use to explore problems and build solutions."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.category} className={`${panel} p-6`}>
                <h3 className="text-base font-medium text-white">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge>{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience">
          <SectionHeading
            id="experience"
            index="04 / EXPERIENCE"
            title="Experience"
          />
          <div className="space-y-4">
            {experience.map((item) => (
              <article key={item.id} className={`${panel} p-6 sm:p-8`}>
                <div className="flex flex-col justify-between gap-2 sm:flex-row">
                  <div>
                    <h3 className="text-xl font-medium text-white">{item.role}</h3>
                    <p className="mt-1 text-zinc-400">{item.organization}</p>
                  </div>
                  <p className="text-sm text-zinc-500">
                    {formatPeriod(item.period)}
                  </p>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education">
          <SectionHeading
            id="education"
            index="05 / EDUCATION"
            title="Education & recognition"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              {education.map((item) => (
                <article key={item.id} className={`${panel} p-6`}>
                  <p className="text-sm text-zinc-500">
                    {item.period.start} – {item.period.end}
                  </p>
                  <h3 className="mt-3 font-medium text-white">{item.program}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{item.institution}</p>
                  <p className="mt-4 text-sm text-blue-200">
                    {item.result.metric}: {item.result.value}
                  </p>
                </article>
              ))}
            </div>
            <div className="space-y-4">
              <article className={`${panel} p-6`}>
                <h3 className="font-medium text-white">Certifications</h3>
                <ul className="mt-4 space-y-3">
                  {certifications.map((certification) => (
                    <li
                      key={certification.id}
                      className="flex items-start justify-between gap-3 text-sm text-zinc-400"
                    >
                      {certification.verificationUrl ? (
                        <a
                          href={certification.verificationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`hover:text-white ${focusRing}`}
                        >
                          {certification.name}
                        </a>
                      ) : (
                        <span>{certification.name}</span>
                      )}
                      {certification.image ? (
                        <a
                          href={certification.image}
                          target="_blank"
                          rel="noreferrer"
                          className={`shrink-0 text-blue-300 hover:text-blue-200 ${focusRing}`}
                        >
                          Certificate
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
              <article className={`${panel} p-6`}>
                <h3 className="font-medium text-white">Achievements</h3>
                <ul className="mt-4 space-y-3">
                  {achievements.map((achievement) => (
                    <li
                      key={achievement.id}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {achievement.statement}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </Section>

        <Section id="contact">
          <SectionHeading
            id="contact"
            index="06 / CONTACT"
            title="Let’s build something meaningful."
            lede="Have an opportunity, a project idea, or just want to connect? I’d be glad to hear from you."
          />
          <a href={`mailto:${profile.email}`} className={buttonPrimary}>
            {profile.email}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Section>
      </main>
      <Footer />
    </>
  )
}
