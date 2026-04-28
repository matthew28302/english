'use client'

import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import type { Lesson, Stage } from '@/lib/grammar-types'
import type { ProgressData } from '@/hooks/use-progress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Bookmark,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Circle,
  Lightbulb,
  ListChecks,
  List,
  MessageSquare,
  Sparkles,
  Star,
  Trophy,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const stageColorMap: Record<string, { bg: string; text: string; badge: string; border: string; accent: string; darkBg: string; darkBadge: string }> = {
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    border: 'border-emerald-200',
    accent: 'bg-emerald-500',
    darkBg: 'dark:bg-emerald-950/30',
    darkBadge: 'dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    border: 'border-amber-200',
    accent: 'bg-amber-500',
    darkBg: 'dark:bg-amber-950/30',
    darkBadge: 'dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800',
  },
  rose: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    border: 'border-rose-200',
    accent: 'bg-rose-500',
    darkBg: 'dark:bg-rose-950/30',
    darkBadge: 'dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-800',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    badge: 'bg-violet-100 text-violet-800 border-violet-200',
    border: 'border-violet-200',
    accent: 'bg-violet-500',
    darkBg: 'dark:bg-violet-950/30',
    darkBadge: 'dark:bg-violet-900/50 dark:text-violet-300 dark:border-violet-800',
  },
}

interface LessonViewProps {
  lesson: Lesson
  stage: Stage
  progress: ProgressData | undefined
  onMarkComplete: (lessonId: string) => void
  onToggleBookmark: (lessonId: string) => void
  onSaveQuizScore: (lessonId: string, score: number) => void
  onGoHome: () => void
  onNavigateLesson?: (direction: 'prev' | 'next') => void
  hasPrevLesson?: boolean
  hasNextLesson?: boolean
  currentLessonIndex?: number
  totalLessonsInStage?: number
}

export function LessonView({
  lesson,
  stage,
  progress,
  onMarkComplete,
  onToggleBookmark,
  onSaveQuizScore,
  onGoHome,
  onNavigateLesson,
  hasPrevLesson = false,
  hasNextLesson = false,
  currentLessonIndex,
  totalLessonsInStage,
}: LessonViewProps) {
  const colors = stageColorMap[stage.color] || stageColorMap.emerald
  const isCompleted = progress?.completed ?? false
  const isBookmarked = progress?.bookmarked ?? false

  // Scroll to top on lesson change
  const containerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
    // Also scroll the parent main element
    const mainEl = containerRef.current?.closest('main')
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [lesson.id])

  // Quiz state - reset is handled by parent key={lesson.id}
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [quizScore, setQuizScore] = useState<number | null>(null)

  const handleQuizSubmit = useCallback(() => {
    if (lesson.quiz.length === 0) return
    let correct = 0
    for (let i = 0; i < lesson.quiz.length; i++) {
      if (quizAnswers[i] === lesson.quiz[i].correctIndex) {
        correct++
      }
    }
    const score = Math.round((correct / lesson.quiz.length) * 100)
    setQuizScore(score)
    setQuizSubmitted(true)
    onSaveQuizScore(lesson.id, score)

    if (score >= 80) {
      toast.success('Xuất sắc!', { description: `Bạn đạt ${score}% - ${correct}/${lesson.quiz.length} câu đúng!` })
    } else if (score >= 50) {
      toast('Khá tốt!', { description: `Bạn đạt ${score}% - Hãy thử lại để cải thiện.` })
    } else {
      toast.error('Cần cố gắng hơn!', { description: `Bạn đạt ${score}% - Hãy ôn lại bài học.` })
    }
  }, [lesson, quizAnswers, onSaveQuizScore])

  const handleResetQuiz = useCallback(() => {
    setQuizAnswers({})
    setQuizSubmitted(false)
    setQuizScore(null)
  }, [])

  const handleMarkComplete = useCallback(() => {
    onMarkComplete(lesson.id)
    if (!isCompleted) {
      toast.success('Đã đánh dấu hoàn thành!', {
        description: 'Tuyệt vời! Bạn đã hoàn thành bài học này.',
      })
    }
  }, [onMarkComplete, lesson.id, isCompleted])

  // Generate a stable ID for subtopic anchors
  const getSubtopicId = (index: number) => `subtopic-${lesson.id}-${index}`

  return (
    <div ref={containerRef} className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <button
              onClick={onGoHome}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              Trang chủ
            </button>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-3.5 w-3.5" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <span className={cn('text-sm font-medium', colors.text)}>
              {stage.level} - {stage.titleVi}
            </span>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-3.5 w-3.5" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage className="text-sm">{lesson.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Lesson Header */}
      <motion.div
        key={lesson.id + '-header'}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-3"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={cn(colors.badge, colors.darkBadge)}>
                {stage.level}
              </Badge>
              {currentLessonIndex !== undefined && totalLessonsInStage !== undefined && (
                <Badge variant="secondary" className="text-xs">
                  Bài {currentLessonIndex + 1}/{totalLessonsInStage}
                </Badge>
              )}
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                {lesson.title}
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">{lesson.titleVi}</p>
            {lesson.description && (
              <p className="text-sm text-muted-foreground/80">{lesson.description}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onToggleBookmark(lesson.id)}
                  className={cn(
                    isBookmarked && 'border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700'
                  )}
                >
                  <Bookmark
                    className={cn('h-4 w-4', isBookmarked && 'fill-amber-500 text-amber-500')}
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isBookmarked ? 'Bỏ lưu' : 'Lưu bài học'}
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={isCompleted ? 'default' : 'outline'}
                  size="sm"
                  onClick={handleMarkComplete}
                  className={cn(
                    isCompleted && 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  )}
                >
                  <CheckCircle className="mr-1.5 h-4 w-4" />
                  {isCompleted ? 'Đã hoàn thành' : 'Hoàn thành'}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isCompleted ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu đã hoàn thành'}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Progress indicator */}
        {isCompleted && (
          <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="h-4 w-4 fill-emerald-500 text-white" />
            <span>Bạn đã hoàn thành bài học này</span>
            {progress?.quizScore !== null && progress?.quizScore !== undefined && (
              <Badge variant="secondary" className="ml-2">
                <Trophy className="mr-1 h-3 w-3" />
                Điểm: {progress.quizScore}%
              </Badge>
            )}
          </div>
        )}
      </motion.div>

      <Separator />

      {/* Table of Contents */}
      {lesson.subtopics.length > 1 && (
        <motion.div
          key={lesson.id + '-toc'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="overflow-hidden">
            <CardHeader className="bg-muted/50 pb-3">
              <div className="flex items-center gap-2">
                <List className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm font-semibold">Mục lục</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-2">
              <nav className="flex flex-wrap gap-1.5">
                {lesson.subtopics.map((subtopic, stIdx) => (
                  <a
                    key={stIdx}
                    href={`#${getSubtopicId(stIdx)}`}
                    onClick={(e) => {
                      e.preventDefault()
                      const el = document.getElementById(getSubtopicId(stIdx))
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors hover:bg-muted',
                      colors.border,
                      'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <span className={cn('font-bold', colors.text)}>{stIdx + 1}</span>
                    {subtopic.title}
                  </a>
                ))}
              </nav>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Subtopics */}
      <AnimatePresence mode="wait">
        <motion.div
          key={lesson.id + '-subtopics'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="space-y-6"
        >
          {lesson.subtopics.map((subtopic, stIdx) => (
            <motion.div
              key={stIdx}
              id={getSubtopicId(stIdx)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: stIdx * 0.05 }}
              className="scroll-mt-20"
            >
              <Card className={cn('overflow-hidden', colors.border)}>
                <CardHeader className={cn('pb-3', colors.bg, colors.darkBg)}>
                  <div className="flex items-center gap-2">
                    <div className={cn('flex h-7 w-7 items-center justify-center rounded-md text-white text-xs font-bold', colors.accent)}>
                      {stIdx + 1}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{subtopic.title}</CardTitle>
                      <p className={cn('text-sm', colors.text)}>{subtopic.titleVi}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5 pt-4">
                  {/* Content text */}
                  {subtopic.content && (
                    <div className="space-y-2">
                      <p className="text-sm leading-relaxed text-muted-foreground">{subtopic.content}</p>
                    </div>
                  )}

                  {/* Key Points */}
                  {subtopic.keyPoints.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        Điểm chính
                      </h4>
                      <ul className="space-y-1.5 ml-1">
                        {subtopic.keyPoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Circle className={cn('h-2 w-2 mt-1.5 shrink-0 fill-current', colors.text)} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Examples - with alternating row colors */}
                  {subtopic.examples.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        <MessageSquare className="h-4 w-4 text-blue-500" />
                        Ví dụ
                      </h4>
                      <div className="overflow-hidden rounded-lg border">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className={cn('border-b', colors.bg, colors.darkBg)}>
                              <th className="px-4 py-2.5 text-left font-medium">English</th>
                              <th className="px-4 py-2.5 text-left font-medium">Tiếng Việt</th>
                            </tr>
                          </thead>
                          <tbody>
                            {subtopic.examples.map((ex, eIdx) => (
                              <tr
                                key={eIdx}
                                className={cn(
                                  'border-b last:border-b-0 transition-colors',
                                  eIdx % 2 === 0 ? 'bg-background' : 'bg-muted/30',
                                  'hover:bg-muted/50'
                                )}
                              >
                                <td className="px-4 py-2.5 font-medium text-foreground">
                                  {ex.english}
                                </td>
                                <td className="px-4 py-2.5 text-muted-foreground">
                                  {ex.vietnamese}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <Separator />

      {/* Quiz Section */}
      {lesson.quiz.length > 0 && (
        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Bài kiểm tra</CardTitle>
              </div>
              {quizSubmitted && quizScore !== null && (
                <div className="flex items-center gap-2">
                  <Badge
                    className={cn(
                      'text-sm px-3 py-1',
                      quizScore >= 80
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800'
                        : quizScore >= 50
                          ? 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800'
                          : 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-800'
                    )}
                  >
                    {quizScore >= 80 ? (
                      <Star className="mr-1 h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />
                    ) : quizScore >= 50 ? (
                      <Sparkles className="mr-1 h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="mr-1 h-3.5 w-3.5" />
                    )}
                    {quizScore}%
                  </Badge>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            {quizSubmitted && quizScore !== null && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Kết quả</span>
                  <span className="font-medium">
                    {lesson.quiz.filter((q, i) => quizAnswers[i] === q.correctIndex).length} / {lesson.quiz.length} đúng
                  </span>
                </div>
                <Progress
                  value={quizScore}
                  className={cn(
                    'h-2',
                    quizScore >= 80
                      ? '[&>div]:bg-emerald-500'
                      : quizScore >= 50
                        ? '[&>div]:bg-amber-500'
                        : '[&>div]:bg-rose-500'
                  )}
                />
              </div>
            )}

            {lesson.quiz.map((question, qIdx) => {
              const selectedAnswer = quizAnswers[qIdx]
              const isCorrect = selectedAnswer === question.correctIndex

              return (
                <div key={qIdx} className="space-y-3">
                  <div className="flex items-start gap-2">
                    <span className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                      quizSubmitted
                        ? isCorrect
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                          : selectedAnswer !== undefined
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300'
                            : 'bg-muted text-muted-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}>
                      {qIdx + 1}
                    </span>
                    <p className="text-sm font-medium leading-relaxed pt-0.5">
                      {question.question}
                    </p>
                  </div>

                  <RadioGroup
                    value={selectedAnswer !== undefined ? String(selectedAnswer) : ''}
                    onValueChange={(val) => {
                      if (!quizSubmitted) {
                        setQuizAnswers((prev) => ({ ...prev, [qIdx]: Number(val) }))
                      }
                    }}
                    className="ml-8 space-y-2"
                    disabled={quizSubmitted}
                  >
                    {question.options.map((option, oIdx) => {
                      const isThisCorrect = oIdx === question.correctIndex
                      const isThisSelected = selectedAnswer === oIdx

                      return (
                        <div
                          key={oIdx}
                          className={cn(
                            'flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors',
                            quizSubmitted && isThisCorrect && 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700',
                            quizSubmitted && isThisSelected && !isThisCorrect && 'border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-700',
                            !quizSubmitted && isThisSelected && 'border-primary bg-primary/5',
                            !quizSubmitted && !isThisSelected && 'hover:bg-muted/50'
                          )}
                        >
                          <RadioGroupItem
                            value={String(oIdx)}
                            id={`q${qIdx}-o${oIdx}`}
                            className={cn(
                              quizSubmitted && isThisCorrect && 'border-emerald-500 text-emerald-500',
                              quizSubmitted && isThisSelected && !isThisCorrect && 'border-rose-500 text-rose-500'
                            )}
                          />
                          <Label
                            htmlFor={`q${qIdx}-o${oIdx}`}
                            className={cn(
                              'flex-1 cursor-pointer font-normal',
                              quizSubmitted && isThisCorrect && 'font-medium'
                            )}
                          >
                            {option}
                          </Label>
                          {quizSubmitted && isThisCorrect && (
                            <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                          )}
                        </div>
                      )
                    })}
                  </RadioGroup>

                  {quizSubmitted && (
                    <div className={cn(
                      'ml-8 rounded-md border px-3 py-2 text-sm',
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800'
                        : 'border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800'
                    )}>
                      <span className="font-medium">Giải thích: </span>
                      {question.explanation}
                    </div>
                  )}
                </div>
              )
            })}

            <div className="flex gap-3 pt-2">
              {!quizSubmitted ? (
                <Button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length < lesson.quiz.length}
                  className="w-full sm:w-auto"
                >
                  <Trophy className="mr-2 h-4 w-4" />
                  Nộp bài
                </Button>
              ) : (
                <Button variant="outline" onClick={handleResetQuiz} className="w-full sm:w-auto">
                  Làm lại
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lesson Navigation */}
      {onNavigateLesson && (hasPrevLesson || hasNextLesson) && (
        <>
          <Separator />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between gap-4 py-2"
          >
            <Button
              variant="outline"
              onClick={() => onNavigateLesson('prev')}
              disabled={!hasPrevLesson}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Bài trước</span>
              <span className="sm:hidden">Trước</span>
            </Button>

            {currentLessonIndex !== undefined && totalLessonsInStage !== undefined && (
              <div className="flex items-center gap-1">
                {Array.from({ length: totalLessonsInStage }, (_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'h-1.5 rounded-full transition-all',
                      i === currentLessonIndex
                        ? cn('w-6', colors.accent)
                        : i < currentLessonIndex
                          ? 'bg-emerald-400 dark:bg-emerald-600 w-1.5'
                          : 'bg-muted-foreground/20 w-1.5'
                    )}
                  />
                ))}
              </div>
            )}

            <Button
              variant="outline"
              onClick={() => onNavigateLesson('next')}
              disabled={!hasNextLesson}
              className="gap-2"
            >
              <span className="hidden sm:inline">Bài sau</span>
              <span className="sm:hidden">Sau</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </>
      )}
    </div>
  )
}
