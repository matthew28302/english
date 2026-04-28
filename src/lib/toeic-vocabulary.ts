import type { VocabTopic } from './grammar-types';
import { toeicVocabularyP1 } from './toeic-vocabulary-p1';
import { toeicVocabularyP2 } from './toeic-vocabulary-p2';

export const toeicVocabulary: VocabTopic[] = [
  ...toeicVocabularyP1,
  ...toeicVocabularyP2,
];
