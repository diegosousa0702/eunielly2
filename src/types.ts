export interface Question {
  id: number;
  topic: string;
  text: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

export type Screen = 'home' | 'exam' | 'result' | 'history' | 'library' | 'profile';

export interface ExamResult {
  score: number;
  total: number;
  timeSpent: string;
  wrongQuestions: {
    question: Question;
    userAnswerId: string;
  }[];
}
