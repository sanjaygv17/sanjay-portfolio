/**
 * Portfolio domain contracts.
 * Records in src/data may contain only supplied facts.
 * Demo URLs, verification URLs, diagrams, and personal contribution
 * text stay unset until a real value exists.
 */

/** http(s) URL. Rejects placeholders and relative paths. */
export type ExternalUrl = `https://${string}` | `http://${string}`

/** Absolute public path served from the site root. */
export type PublicPath = `/${string}`

export type EmailAddress = `${string}@${string}.${string}`

export type SocialPlatform = 'LinkedIn' | 'GitHub' | 'LeetCode'

export type SkillCategory =
  | 'Programming Languages'
  | 'Machine Learning and Data Science'
  | 'Generative AI and NLP'
  | 'Frameworks, Tools and Databases'
  | 'Core Computer Science'

export type ProjectType = 'Individual Project' | 'Team Project'

export type ProjectCategory =
  | 'Machine Learning'
  | 'Generative AI'
  | 'Web Development'

export type AcademicMetric = 'CGPA' | 'Aggregate'

/**
 * Inclusive range using the source labels.
 * Year-only and month-year labels are both valid; dates are not normalized.
 */
export interface DateRange {
  readonly start: string
  readonly end: string
}

export interface Profile {
  readonly name: string
  readonly title: string
  readonly focus: string
  readonly location: string
  readonly email: EmailAddress
  readonly phone: string
  readonly resumePath: PublicPath
  readonly summary: string
}

export interface SocialLink {
  readonly platform: SocialPlatform
  readonly url: ExternalUrl
}

export interface SkillGroup {
  readonly category: SkillCategory
  readonly skills: readonly string[]
}

export interface Experience {
  readonly id: string
  readonly role: string
  readonly organization: string
  readonly period: DateRange
  readonly highlights: readonly string[]
}

export interface AcademicResult {
  readonly metric: AcademicMetric
  readonly value: string
}

export interface Education {
  readonly id: string
  readonly institution: string
  readonly location?: string
  readonly program: string
  readonly period: DateRange
  readonly result: AcademicResult
}

export interface Project {
  readonly slug: string
  readonly title: string
  /** Unset when the source record has no dates. */
  readonly period?: DateRange
  readonly projectType: ProjectType
  readonly featured: boolean
  readonly category: ProjectCategory
  readonly technologies: readonly string[]
  readonly githubUrl: ExternalUrl
  /** Set only when the source gives prose separate from the feature list. */
  readonly description?: string
  readonly problem?: string
  readonly solution?: string
  readonly features: readonly string[]
  readonly images: readonly string[]
  readonly architectureDiagram?: string
  /** Leave unset when no public demo was provided. */
  readonly liveDemoUrl?: ExternalUrl
  /**
   * Personal contribution on shared work.
   * Leave unset until a verified statement exists.
   */
  readonly myContribution?: string
  readonly resultsAndAchievements?: readonly string[]
}

export interface Certification {
  readonly id: string
  readonly name: string
  readonly image?: string
  readonly verificationUrl?: ExternalUrl
}

export interface Achievement {
  readonly id: string
  readonly statement: string
}
