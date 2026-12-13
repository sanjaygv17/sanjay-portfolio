import type { SkillGroup } from '../types/portfolio.ts'

export const skillGroups = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'SQL', 'Java', 'C', 'JavaScript'],
  },
  {
    category: 'Machine Learning and Data Science',
    skills: [
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'XGBoost',
      'Random Forest',
      'LSTM',
      'ARIMA',
      'Time-Series Forecasting',
      'Feature Engineering',
      'SMOTE',
      'GridSearchCV',
      'Model Evaluation',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    category: 'Generative AI and NLP',
    skills: [
      'LLMs',
      'RAG',
      'LoRA',
      'QLoRA',
      'Phi-3',
      'Vicuna-7B',
      'Llama 3.2',
      'Ollama',
      'Whisper',
      'BGE-M3 Embeddings',
      'Cosine Similarity Retrieval',
    ],
  },
  {
    category: 'Frameworks, Tools and Databases',
    skills: [
      'FastAPI',
      'REST APIs',
      'React.js',
      'Node.js',
      'MongoDB',
      'MySQL',
      'Git',
      'Docker',
      'Jupyter',
      'Power BI',
      'AWS',
    ],
  },
  {
    category: 'Core Computer Science',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
] as const satisfies readonly SkillGroup[]
