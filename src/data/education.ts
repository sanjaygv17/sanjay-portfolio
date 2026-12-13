import type { Education } from '../types/portfolio.ts'

export const education = [
  {
    id: 'dsatm-be-cse-data-science',
    institution: 'Dayananda Sagar Academy of Technology and Management',
    location: 'Bengaluru',
    program: 'B.E. Computer Science and Engineering – Data Science',
    period: {
      start: 'September 2023',
      end: 'July 2027',
    },
    result: {
      metric: 'CGPA',
      value: '8.59',
    },
  },
  {
    id: 'edu-asia-pu-college-pcmb',
    institution: 'Edu Asia PU College',
    program: 'PCMB',
    period: {
      start: '2021',
      end: '2022',
    },
    result: {
      metric: 'Aggregate',
      value: '83.5%',
    },
  },
] as const satisfies readonly Education[]
