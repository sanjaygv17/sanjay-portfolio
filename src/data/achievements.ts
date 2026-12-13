import type { Achievement } from '../types/portfolio.ts'

export const achievements = [
  {
    id: 'solved-200-plus-dsa-problems',
    statement: 'Solved 200+ Data Structures and Algorithms problems',
  },
  {
    id: 'hackathon-participation',
    statement: 'Participated in multiple hackathons',
  },
  {
    id: 'smart-education-hackathon',
    statement:
      'Worked on a Smart Education solution during hackathon participation',
  },
] as const satisfies readonly Achievement[]
