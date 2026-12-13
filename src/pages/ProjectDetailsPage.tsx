import { ArrowLeft, ArrowUpRight, Layers3 } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects.ts'
import { formatPeriod } from '../lib/format.ts'
import type { Project } from '../types/portfolio.ts'
import { Badge } from '../components/ui/Badge.tsx'
import { buttonPrimary, buttonSecondary, focusRing, panel } from '../components/ui/classes.ts'
import { ProjectVisual } from '../components/projects/ProjectVisual.tsx'

function ProjectGalleryImage({
  project,
  image,
}: {
  project: Project
  image: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <ProjectVisual
        title={project.title}
        category={project.category}
        className="h-64"
      />
    )
  }

  return (
    <img
      src={image}
      alt={`${project.title} project screenshot`}
      className="h-64 w-full rounded-2xl border border-white/[0.08] object-cover"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function ArchitectureViewer({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const diagram = project.architectureDiagram

  return (
    <figure className={`${panel} overflow-hidden p-3 sm:p-5`}>
      {diagram && !failed ? (
        <a
          href={diagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open the architecture diagram for ${project.title} in a new tab`}
          className={`block rounded-xl ${focusRing}`}
        >
          <img
            src={diagram}
            alt={`Architecture diagram for ${project.title}`}
            className="max-h-[36rem] w-full rounded-xl bg-white/[0.03] object-contain"
            onError={() => setFailed(true)}
          />
        </a>
      ) : (
        <div className="grid min-h-56 place-items-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-10 text-center">
          <div>
            <Layers3
              className="mx-auto size-8 text-blue-300/80"
              aria-hidden="true"
            />
            <p className="mt-4 font-medium text-zinc-200">
              Architecture diagram not provided
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
              Add a diagram path to this project&apos;s
              {' '}<code>architectureDiagram</code> field to display it here.
            </p>
          </div>
        </div>
      )}
      <figcaption className="px-1 pt-3 text-xs text-zinc-500">
        Architecture
      </figcaption>
    </figure>
  )
}

export function ProjectDetailsPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <main
        id="content"
        className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-5 py-20 sm:px-8"
      >
        <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
          Project not found
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-white sm:text-5xl">
          This project isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
          The link may be incorrect, or this project may have been removed.
          Browse the project list to find what you&apos;re looking for.
        </p>
        <Link
          to="/#projects"
          className={`mt-8 w-fit ${buttonSecondary}`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Projects
        </Link>
      </main>
    )
  }

  const contribution = project.myContribution?.trim()
  const problem = project.problem?.trim()
  const solution = project.solution?.trim()
  const results = project.resultsAndAchievements?.filter((result) =>
    result.trim(),
  )
  const description =
    project.description?.trim() ||
    'A detailed project overview has not been added yet.'

  return (
    <main id="content" className="min-h-screen">
      <article className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14">
        <Link
          to="/#projects"
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white ${focusRing}`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <header className="mt-10 border-b border-white/[0.08] pb-10 sm:mt-14 sm:pb-12">
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{project.category}</Badge>
            <Badge>{project.projectType}</Badge>
            {project.period ? (
              <Badge>{formatPeriod(project.period)}</Badge>
            ) : null}
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight tracking-tight text-white sm:text-6xl">
            {project.title}
          </h1>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonSecondary}
            >
              GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonPrimary}
              >
                Live Demo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </header>

        <div className="space-y-12 py-10 sm:space-y-16 sm:py-12">
          <section aria-labelledby="project-overview-heading">
            <h2
              id="project-overview-heading"
              className="text-2xl font-medium tracking-tight text-white"
            >
              Overview
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-zinc-400">
              {description}
            </p>
          </section>

          {problem || solution ? (
            <section
              aria-label="Problem and solution"
              className="grid gap-4 md:grid-cols-2"
            >
              {problem ? (
                <div className={`${panel} p-6 sm:p-7`}>
                  <h2 className="text-xl font-medium text-white">Problem</h2>
                  <p className="mt-3 leading-relaxed text-zinc-400">
                    {problem}
                  </p>
                </div>
              ) : null}
              {solution ? (
                <div className={`${panel} p-6 sm:p-7`}>
                  <h2 className="text-xl font-medium text-white">Solution</h2>
                  <p className="mt-3 leading-relaxed text-zinc-400">
                    {solution}
                  </p>
                </div>
              ) : null}
            </section>
          ) : null}

          <section aria-labelledby="project-features-heading">
            <h2
              id="project-features-heading"
              className="text-2xl font-medium tracking-tight text-white"
            >
              Key features
            </h2>
            {project.features.length > 0 ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className={`${panel} flex gap-3 p-5 leading-relaxed text-zinc-300`}
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-zinc-400">
                Feature details have not been added yet.
              </p>
            )}
          </section>

          <section aria-labelledby="project-technologies-heading">
            <h2
              id="project-technologies-heading"
              className="text-2xl font-medium tracking-tight text-white"
            >
              Technologies
            </h2>
            {project.technologies.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge>{technology}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-zinc-400">
                Technologies have not been listed yet.
              </p>
            )}
          </section>

          <section aria-labelledby="project-gallery-heading">
            <h2
              id="project-gallery-heading"
              className="text-2xl font-medium tracking-tight text-white"
            >
              Project gallery
            </h2>
            {project.images.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.images.map((image, index) => (
                  <ProjectGalleryImage
                    key={`${image}-${index}`}
                    project={project}
                    image={image}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-5">
                <ProjectVisual
                  title={project.title}
                  category={project.category}
                  className="h-64"
                />
                <p className="mt-3 text-sm text-zinc-500">
                  Screenshots have not been added yet.
                </p>
              </div>
            )}
          </section>

          <section aria-labelledby="project-architecture-heading">
            <h2
              id="project-architecture-heading"
              className="mb-5 text-2xl font-medium tracking-tight text-white"
            >
              Architecture
            </h2>
            <ArchitectureViewer project={project} />
          </section>

          {contribution ? (
            <section aria-labelledby="project-contribution-heading">
              <h2
                id="project-contribution-heading"
                className="text-2xl font-medium tracking-tight text-white"
              >
                My Contribution
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-zinc-400">
                {contribution}
              </p>
            </section>
          ) : null}

          {results && results.length > 0 ? (
            <section aria-labelledby="project-results-heading">
              <h2
                id="project-results-heading"
                className="text-2xl font-medium tracking-tight text-white"
              >
                Results &amp; Achievements
              </h2>
              <ul className="mt-5 space-y-3">
                {results.map((result) => (
                  <li
                    key={result}
                    className="flex gap-3 leading-relaxed text-zinc-400"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {result}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </main>
  )
}
