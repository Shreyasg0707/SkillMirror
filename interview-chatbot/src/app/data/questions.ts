import { Question } from '../models/question.model';

export const QUESTIONS: Question[] = [
  {
    question: 'Which language runs in a web browser?',
    options: ['Java', 'C', 'Python', 'JavaScript'],
    answer: 'JavaScript'
  },
  {
    question: 'Which programming language is primarily used for iOS development?',
    options: ['Swift', 'Java', 'Kotlin', 'Python'],
    answer: 'Swift'
  },
  {
    question: 'What does HTML stand for?',
    options: [
      'Hyper Trainer Markup Language',
      'Hyper Text Markup Language',
      'Hyperlinks Text Mark Language',
      'Home Tool Markup Language'
    ],
    answer: 'Hyper Text Markup Language'
  },
  {
    question: 'Which keyword is used to declare a constant in JavaScript?',
    options: ['var', 'let', 'const', 'constant'],
    answer: 'const'
  },
  {
    question: 'What is the purpose of CSS?',
    options: [
      'Structure web pages',
      'Style web pages',
      'Add interactivity',
      'Store data'
    ],
    answer: 'Style web pages'
  }
];