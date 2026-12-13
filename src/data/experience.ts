import type { Experience } from '../types/portfolio.ts'

export const experience = [
  {
    id: 'navadita-infotech-machine-learning-intern',
    role: 'Machine Learning Intern',
    organization: 'Navadita Infotech',
    period: {
      start: 'July 2025',
      end: 'August 2025',
    },
    highlights: [
      'Developed end-to-end machine learning pipelines using Pandas, NumPy, and Scikit-learn',
      'Worked with a dataset containing 18,450 records',
      'Performed data preprocessing and feature engineering',
      'Tuned Random Forest and Gradient Boosting models using GridSearchCV',
      'Improved model accuracy from 84.6% to 92.3%',
      'Achieved an F1 score of 0.91 and AUC-ROC of 0.96',
      'Applied SMOTE to address class imbalance, improving the distribution from 74:26 to 50:50',
      'Presented experiment results and insights to stakeholders',
    ],
  },
] as const satisfies readonly Experience[]
