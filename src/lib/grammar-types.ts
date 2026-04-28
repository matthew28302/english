export interface Example {
  english: string;
  vietnamese: string;
}

export interface SubTopic {
  title: string;
  titleVi?: string;
  content?: string;
  examples: Example[];
  keyPoints: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleVi: string;
  description?: string;
  subtopics: SubTopic[];
  quiz: QuizQuestion[];
}

export interface Stage {
  id: string;
  color: string;
  level: string;
  title?: string;
  titleVi: string;
  description?: string;
  lessons: Lesson[];
}

export interface VocabWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string; // "n.", "v.", "adj.", "adv.", "prep.", "conj."
  meaning: string; // Vietnamese meaning
  example: string; // English example sentence
  exampleVi: string; // Vietnamese translation of example
}

export interface VocabTopic {
  id: string;
  name: string;
  nameVi: string;
  words: VocabWord[];
}
