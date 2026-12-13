import type { DateRange } from '../types/portfolio.ts'

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((part) => part.length > 0)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function firstSentence(text: string): string {
  const match = /^[\s\S]*?[.!?](?=\s|$)/.exec(text)
  return match?.[0]?.trim() ?? text
}

export function formatPeriod(period: DateRange): string {
  return `${period.start} – ${period.end}`
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

const titleSkip = new Set(['and', 'the', 'for', 'with', 'using', 'from'])

export function markFromTitle(title: string): string {
  const words = title
    .split(/[^A-Za-z0-9+]+/)
    .filter((word) => word.length > 2 && !titleSkip.has(word.toLowerCase()))
  const mark = words
    .slice(0, 3)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
  return mark || title.slice(0, 2).toUpperCase()
}
