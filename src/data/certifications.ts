import type { Certification } from '../types/portfolio.ts'

export const certifications = [
  {
    id: 'aws-certified-cloud-practitioner',
    name: 'AWS Certified Cloud Practitioner',
    image: undefined,
    verificationUrl: undefined,
  },
  {
    id: 'servicenow-certified-system-administrator-csa',
    name: 'ServiceNow Certified System Administrator (CSA)',
    image: undefined,
    verificationUrl: undefined,
  },
  {
    id: 'servicenow-certified-application-developer-cad',
    name: 'ServiceNow Certified Application Developer (CAD)',
    image: undefined,
    verificationUrl: undefined,
  },
] as const satisfies readonly Certification[]
