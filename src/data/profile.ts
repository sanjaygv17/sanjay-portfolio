import type { Profile } from '../types/portfolio.ts'

export const profile = {
  name: 'Sanjay G V',
  title: 'Aspiring AI Engineer',
  focus: 'Machine Learning & Generative AI',
  location: 'Bengaluru, India',
  email: 'sanjaygv47@gmail.com',
  phone: '+91 9611814491',
  resumePath: '/resume/Sanjay_GV_Resume.pdf',
  summary:
    'Computer Science and Data Science undergraduate passionate about building intelligent applications and solving real-world problems through AI and technology. Experience includes developing machine learning pipelines, implementing time-series forecasting systems, fine-tuning large language models, and building Retrieval-Augmented Generation (RAG) applications.',
} as const satisfies Profile
