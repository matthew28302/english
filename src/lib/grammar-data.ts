import type { Stage, Lesson, SubTopic } from './grammar-types'
import { stage1 } from './grammar-stage1'
import { stage2 } from './grammar-stage2'
import { stage3 } from './grammar-stage3'
import { stage4 } from './grammar-stage4'

// Normalize data: some stages use `subTopics` (capital T), others use `subtopics` (lowercase)
// We normalize everything to `subtopics` (lowercase) to match the type definition
function normalizeLesson(lesson: Record<string, unknown>): Lesson {
  // Handle both `subTopics` and `subtopics` property names
  const rawSubtopics = (lesson.subTopics || lesson.subtopics || []) as SubTopic[]
  return {
    id: lesson.id as string,
    title: lesson.title as string,
    titleVi: lesson.titleVi as string,
    description: lesson.description as string | undefined,
    subtopics: rawSubtopics,
    quiz: (lesson.quiz || []) as Lesson['quiz'],
  }
}

function normalizeStage(stage: Record<string, unknown>): Stage {
  const lessons = ((stage.lessons || []) as Record<string, unknown>[]).map(normalizeLesson)
  return {
    id: stage.id as string,
    color: stage.color as string,
    level: stage.level as string,
    title: stage.title as string | undefined,
    titleVi: stage.titleVi as string,
    description: stage.description as string | undefined,
    lessons,
  }
}

export const grammarData: Stage[] = [
  normalizeStage(stage1),
  normalizeStage(stage2),
  normalizeStage(stage3),
  normalizeStage(stage4),
]

export type { Stage, Lesson, SubTopic, QuizQuestion, Example } from './grammar-types'
