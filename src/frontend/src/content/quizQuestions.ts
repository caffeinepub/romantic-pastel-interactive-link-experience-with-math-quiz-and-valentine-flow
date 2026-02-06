export interface QuizOption {
  label: string;
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  correctAnswer: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'What is 2 + 3?',
    options: [
      { label: 'A', text: '4' },
      { label: 'B', text: '5' },
      { label: 'C', text: '6' },
      { label: 'D', text: '23' },
    ],
    correctAnswer: 'B',
  },
  {
    question: 'What is 10 − 4?',
    options: [
      { label: 'A', text: '5' },
      { label: 'B', text: '7' },
      { label: 'C', text: '6' },
      { label: 'D', text: '14' },
    ],
    correctAnswer: 'C',
  },
  {
    question: 'What is 5 × 2?',
    options: [
      { label: 'A', text: '7' },
      { label: 'B', text: '10' },
      { label: 'C', text: '12' },
      { label: 'D', text: '52' },
    ],
    correctAnswer: 'B',
  },
  {
    question: 'What is 12 ÷ 3?',
    options: [
      { label: 'A', text: '6' },
      { label: 'B', text: '3' },
      { label: 'C', text: '5' },
      { label: 'D', text: '4' },
    ],
    correctAnswer: 'D',
  },
  {
    question: 'Which number is bigger?',
    options: [
      { label: 'A', text: '9' },
      { label: 'B', text: '12' },
      { label: 'C', text: '5' },
      { label: 'D', text: '10' },
    ],
    correctAnswer: 'B',
  },
];
