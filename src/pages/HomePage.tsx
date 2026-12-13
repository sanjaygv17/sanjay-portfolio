import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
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
import { ProjectPreview } from '../components/projects/ProjectPreview.tsx'
import { Badge } from '../components/ui/Badge.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { Section } from '../components/ui/Section.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { SpotlightCard } from '../components/ui/SpotlightCard.tsx'
import {
  buttonPrimary,
  buttonSecondary,
  focusRing,
} from '../components/ui/classes.ts'

const skillFilters = [
  'All',
  'AI & GenAI',
  'ML & Data Science',
  'Full Stack & Cloud',
  'Core CS',
] as const

type SkillFilter = (typeof skillFilters)[number]

function getIstTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date())
}

function categoryIcon(category: string): LucideIcon {
  if (category === 'Machine Learning and Data Science') return Activity
  if (category === 'Generative AI and NLP') return BrainCircuit
  if (category === 'Frameworks, Tools and Databases') return Cloud
  if (category === 'Core Computer Science') return Cpu
  return Code2
}

function matchesSkillFilter(category: string, filter: SkillFilter) {
  if (filter === 'All') return true
  if (filter === 'AI & GenAI') return category === 'Generative AI and NLP'
  if (filter === 'ML & Data Science') {
    return category === 'Machine Learning and Data Science'
  }
  if (filter === 'Full Stack & Cloud') {
    return (
      category === 'Programming Languages' ||
      category === 'Frameworks, Tools and Databases'
    )
  }
  return category === 'Core Computer Science'
}

function AboutBento() {
  const [time, setTime] = useState(getIstTime)
  const dsaStatement = achievements.find(
    (achievement) => achievement.id === 'solved-200-plus-dsa-problems',
  )?.statement
  const dsaCount = dsaStatement?.match(/\d[\d,]*\+/)?.[0] ?? '200+'
  const cgpa =
    education.find((item) => item.result.metric === 'CGPA')?.result.value ??
    '8.59'

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getIstTime()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
      <Reveal className="col-span-2 lg:col-span-4 lg:row-span-2">
        <SpotlightCard className="h-full min-h-64 p-6 sm:p-8">
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-blue-200/80 uppercase">
                A little about me
              </p>
              <h3 className="mt-4 max-w-xl font-serif text-2xl leading-snug tracking-tight text-white sm:text-3xl">
                Curious by nature, practical by design.
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                {profile.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Computer Science</Badge>
              <Badge>Data Science</Badge>
              <Badge>AI engineering</Badge>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal className="col-span-1 lg:col-span-2" delay={0.06}>
        <SpotlightCard className="h-full min-h-40 p-5 sm:p-6">
          <div className="flex size-10 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-400/10 text-blue-200">
            <BrainCircuit className="size-5" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs tracking-[0.14em] text-zinc-500 uppercase">
            Current focus
          </p>
          <p className="mt-2 text-base font-medium leading-snug text-white sm:text-lg">
            {profile.focus}
          </p>
        </SpotlightCard>
      </Reveal>

      <Reveal className="col-span-1 lg:col-span-2" delay={0.12}>
        <SpotlightCard className="h-full min-h-40 p-5 sm:p-6">
          <div className="flex items-start justify-between">
            <div className="flex size-10 items-center justify-center rounded-xl border border-indigo-300/15 bg-indigo-400/10 text-indigo-200">
              <MapPin className="size-5" aria-hidden="true" />
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-zinc-400">
              {time} IST
            </span>
          </div>
          <p className="mt-5 text-xs tracking-[0.14em] text-zinc-500 uppercase">
            Based in
          </p>
          <p className="mt-2 text-base font-medium text-white sm:text-lg">
            {profile.location}
          </p>
        </SpotlightCard>
      </Reveal>

      <Reveal className="col-span-2 lg:col-span-3" delay={0.08}>
        <SpotlightCard className="h-full p-5 sm:p-6">
          <p className="text-xs tracking-[0.14em] text-zinc-500 uppercase">
            Quick stats
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="border-r border-white/10 pr-3">
              <p className="font-serif text-3xl tracking-tight text-white sm:text-4xl">
                {dsaCount}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                DSA problems solved
              </p>
            </div>
            <div className="pl-1">
              <p className="font-serif text-3xl tracking-tight text-white sm:text-4xl">
                {cgpa}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                CGPA
              </p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal className="col-span-2 lg:col-span-3" delay={0.14}>
        <SpotlightCard className="h-full p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex size-10 items-center justify-center rounded-xl border border-emerald-300/15 bg-emerald-400/10 text-emerald-200">
                <Download className="size-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs tracking-[0.14em] text-zinc-500 uppercase">
                Resume
              </p>
              <h3 className="mt-1 text-lg font-medium text-white">
                A closer look at my experience
              </h3>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={profile.resumePath}
                download
                className={`inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-xs font-medium text-zinc-950 transition hover:-translate-y-0.5 hover:bg-blue-50 ${focusRing}`}
              >
                <Download className="size-3.5" aria-hidden="true" />
                Download
              </a>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer"
                aria-label="Preview resume in a new tab"
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs text-zinc-200 transition hover:-translate-y-0.5 hover:border-blue-300/40 hover:text-white ${focusRing}`}
              >
                Preview
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  )
}

function ProjectsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {projects.map((project, index) => (
        <Reveal key={project.slug} delay={index % 2 === 0 ? 0 : 0.08}>
          <SpotlightCard className="h-full overflow-hidden p-3 transition-transform hover:-translate-y-1 sm:p-4">
            <ProjectPreview project={project} />
            <div className="px-1 pb-1 pt-5">
              <div className="flex flex-wrap gap-2">
                <Badge tone="accent">{project.category}</Badge>
                <Badge>{project.projectType}</Badge>
                {project.period ? (
                  <Badge>{formatPeriod(project.period)}</Badge>
                ) : null}
              </div>
              <h3 className="mt-4 text-xl font-medium tracking-tight text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-3 min-h-12 text-sm leading-relaxed text-zinc-400">
                {project.description ??
                  project.features[0] ??
                  'Explore implementation details, technologies, and key features.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((technology) => (
                  <Badge key={technology}>{technology}</Badge>
                ))}
                {project.technologies.length > 4 ? (
                  <Badge>+{project.technologies.length - 4}</Badge>
                ) : null}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className={`mr-auto inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-blue-200 transition hover:bg-blue-400/10 hover:text-blue-100 ${focusRing}`}
                >
                  View project
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  title="View on GitHub"
                  className={`grid size-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white ${focusRing}`}
                >
                  <BrandIcon platform="GitHub" className="size-4" />
                </a>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live demo of ${project.title}`}
                    title="Live demo"
                    className={`grid size-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:-translate-y-0.5 hover:border-blue-300/40 hover:text-blue-200 ${focusRing}`}
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  )
}

function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All')
  const reduceMotion = useReducedMotion()
  const filteredGroups = skillGroups.filter((group) =>
    matchesSkillFilter(group.category, activeFilter),
  )

  return (
    <>
      <div
        role="group"
        aria-label="Filter skills by category"
        className="mb-7 flex flex-wrap gap-2"
      >
        {skillFilters.map((filter) => {
          const selected = activeFilter === filter
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveFilter(filter)}
              className={`relative min-h-10 overflow-hidden rounded-full border px-4 text-sm transition-colors ${focusRing} ${
                selected
                  ? 'border-blue-300/30 text-white'
                  : 'border-white/10 text-zinc-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="active-skill-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-blue-400/15"
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
              ) : null}
              {filter}
            </button>
          )
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeFilter}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {filteredGroups.map((group, index) => {
            const Icon = categoryIcon(group.category)
            return (
              <SpotlightCard
                key={group.category}
                className={`p-5 sm:p-6 ${activeFilter === 'All' && index === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-blue-300/15 bg-blue-400/[0.08] text-blue-200">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-medium text-white">
                    {group.category}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-black/15 px-3 text-xs text-zinc-300 transition-colors hover:border-blue-300/25 hover:text-white">
                        <Icon
                          className="size-3.5 text-blue-200/70"
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </>
  )
}

function ExperienceCards() {
  return (
    <div className="space-y-4">
      {experience.map((item) => (
        <Reveal key={item.id}>
          <SpotlightCard className="p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="flex items-center gap-2 text-blue-200">
                  <Activity className="size-4" aria-hidden="true" />
                  <span className="text-xs tracking-[0.16em] uppercase">
                    {item.role}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-white">
                  {item.organization}
                </h3>
              </div>
              <Badge>{formatPeriod(item.period)}</Badge>
            </div>

            {item.id === 'navadita-infotech-machine-learning-intern' ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.08] bg-black/15 p-4">
                  <p className="font-serif text-2xl tracking-tight text-white sm:text-3xl">
                    84.6% <span className="text-blue-300">→</span> 92.3%
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">Accuracy</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-black/15 p-4">
                  <p className="font-serif text-2xl tracking-tight text-white sm:text-3xl">
                    0.91 <span className="text-zinc-600">/</span> 0.96
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">F1 / AUC-ROC</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-black/15 p-4">
                  <p className="font-serif text-2xl tracking-tight text-white sm:text-3xl">
                    18,450
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">Records</p>
                </div>
              </div>
            ) : null}

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-300" />
                  {highlight}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  )
}

function EducationBento() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.07}>
            <SpotlightCard className="h-full p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-blue-300/15 bg-blue-400/10 text-blue-200">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <Badge>
                  {item.period.start} – {item.period.end}
                </Badge>
              </div>
              <h3 className="mt-5 text-lg font-medium leading-snug text-white">
                {item.program}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.institution}
                {'location' in item && item.location
                  ? ` · ${item.location}`
                  : ''}
              </p>
              <p className="mt-5 inline-flex rounded-lg border border-blue-300/15 bg-blue-400/[0.08] px-3 py-1.5 text-sm text-blue-100">
                {item.result.metric}: {item.result.value}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="space-y-4">
        <Reveal delay={0.08}>
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-amber-300/15 bg-amber-400/10 text-amber-200">
                <Award className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-medium text-white">Certifications</h3>
                <p className="text-xs text-zinc-500">
                  Professional credentials
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {certifications.map((certification) => {
                const Icon = certification.id.includes('aws')
                  ? Cloud
                  : certification.id.includes('system-administrator')
                    ? ShieldCheck
                    : Code2

                return (
                  <li
                    key={certification.id}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/10 p-3"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-amber-100/80">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug text-zinc-200">
                        {certification.name}
                      </p>
                      {certification.verificationUrl ? (
                        <a
                          href={certification.verificationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`mt-1 inline-block text-xs text-blue-300 hover:text-blue-200 ${focusRing}`}
                        >
                          Verify credential
                        </a>
                      ) : null}
                    </div>
                    {certification.image ? (
                      <a
                        href={certification.image}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${certification.name} certificate`}
                        className={`text-xs text-blue-300 hover:text-blue-200 ${focusRing}`}
                      >
                        Image
                      </a>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.14}>
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-violet-300/15 bg-violet-400/10 text-violet-200">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-medium text-white">Achievements</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {achievements.map((achievement) => (
                <li
                  key={achievement.id}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-300" />
                  {achievement.statement}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  )
}

function ProfilePortrait() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-[18rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-400/20 via-indigo-400/10 to-transparent blur-2xl"
      />
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/70 shadow-[0_24px_80px_rgba(0,0,0,0.42)]">
        {!imageFailed ? (
          <img
            src="/images/profile-photo.png"
            alt={`Portrait of ${profile.name}`}
            width={512}
            height={512}
            loading="eager"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Profile photo placeholder for ${profile.name}`}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.22),transparent_58%),linear-gradient(145deg,#181a25,#09090b)]"
          >
            <span className="font-serif text-7xl tracking-tight text-white/90">
              SGV
            </span>
            <span className="mt-3 text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              Profile photo
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.04]"
        />
        <p className="absolute bottom-4 left-5 text-xs font-medium tracking-wide text-white/80">
          {profile.name}
        </p>
      </div>
    </div>
  )
}

export function HomePage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <section
          id="home"
          aria-labelledby="home-heading"
          className="relative isolate mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-[12%] -z-10 size-[min(76vw,38rem)] rounded-full bg-blue-500/[0.12] blur-[120px]"
          />
          <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex min-h-8 items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/[0.07] px-3 py-1 text-xs text-emerald-100/90">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full rounded-full bg-emerald-300 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
                </span>
                Available for AI/ML &amp; Full-Stack Roles
              </div>
              <p className="mb-5 flex items-center gap-2 text-sm text-zinc-400">
                <MapPin className="size-4 text-blue-300" aria-hidden="true" />
                {profile.location}
              </p>
              <h1
                id="home-heading"
                className="font-serif text-5xl leading-[1.05] tracking-tight text-white sm:text-7xl"
              >
                Building thoughtful
                <span className="block bg-gradient-to-r from-blue-200 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                  AI-powered solutions.
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
                I&apos;m {profile.name}, aspiring AI engineer focused on{' '}
                {profile.focus}.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to={{ pathname: '/', hash: '#projects' }}
                  className={`${buttonPrimary} shadow-[0_8px_32px_rgba(37,99,235,0.22)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(59,130,246,0.35)]`}
                >
                  Explore projects
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className={`${buttonSecondary} transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/35 hover:shadow-[0_8px_28px_rgba(59,130,246,0.12)]`}
                >
                  Get in touch
                  <MoveUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 text-sm text-zinc-400 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/30 hover:bg-blue-400/[0.06] hover:text-white ${focusRing}`}
                    >
                      <BrandIcon platform={link.platform} className="size-4" />
                      {link.platform}
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ProfilePortrait />
          </div>
          <a
            href="#about"
            className={`mt-16 inline-flex w-fit items-center gap-2 text-xs tracking-[0.18em] text-zinc-500 uppercase transition-colors hover:text-zinc-300 ${focusRing}`}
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
          />
          <AboutBento />
        </Section>

        <Section id="projects">
          <SectionHeading
            id="projects"
            index="02 / SELECTED WORK"
            title="Projects"
            lede="A selection of machine learning, generative AI, and web development projects."
          />
          <ProjectsGrid />
        </Section>

        <Section id="skills">
          <SectionHeading
            id="skills"
            index="03 / TOOLKIT"
            title="Skills"
            lede="Tools and foundations I use to explore problems and build solutions."
          />
          <SkillsSection />
        </Section>

        <Section id="experience">
          <SectionHeading
            id="experience"
            index="04 / EXPERIENCE"
            title="Experience"
          />
          <ExperienceCards />
        </Section>

        <Section id="education">
          <SectionHeading
            id="education"
            index="05 / EDUCATION"
            title="Education & recognition"
          />
          <EducationBento />
        </Section>

        <Section id="contact">
          <SectionHeading
            id="contact"
            index="06 / CONTACT"
            title="Let’s build something meaningful."
            lede="Have an opportunity, a project idea, or just want to connect? I’d be glad to hear from you."
          />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${profile.email}`}
              className={`${buttonPrimary} w-fit shadow-[0_8px_32px_rgba(37,99,235,0.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(59,130,246,0.32)]`}
            >
              <Mail className="size-4" aria-hidden="true" />
              {profile.email}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-3.5 text-sm text-zinc-400 transition hover:border-blue-300/30 hover:text-white ${focusRing}`}
                >
                  <BrandIcon platform={link.platform} className="size-4" />
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}
