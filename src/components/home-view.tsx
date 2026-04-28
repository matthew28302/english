'use client'

import { useState, useMemo } from 'react'
import type { Stage } from '@/lib/grammar-types'
import type { ProgressData } from '@/hooks/use-progress'
import { toeicVocabulary } from '@/lib/toeic-vocabulary'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  GraduationCap,
  PlayCircle,
  Star,
  Trophy,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Target,
  BookMarked,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const stageColorMap: Record<string, { bg: string; text: string; badge: string; border: string; accent: string; gradient: string; icon: string; progressColor: string; darkBg: string; darkBadge: string }> = {
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    border: 'border-emerald-200',
    accent: 'bg-emerald-500',
    gradient: 'from-emerald-500 to-emerald-600',
    icon: 'text-emerald-500',
    progressColor: '[&>div]:bg-emerald-500',
    darkBg: 'dark:bg-emerald-950/30',
    darkBadge: 'dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    border: 'border-amber-200',
    accent: 'bg-amber-500',
    gradient: 'from-amber-500 to-amber-600',
    icon: 'text-amber-500',
    progressColor: '[&>div]:bg-amber-500',
    darkBg: 'dark:bg-amber-950/30',
    darkBadge: 'dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800',
  },
  rose: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    border: 'border-rose-200',
    accent: 'bg-rose-500',
    gradient: 'from-rose-500 to-rose-600',
    icon: 'text-rose-500',
    progressColor: '[&>div]:bg-rose-500',
    darkBg: 'dark:bg-rose-950/30',
    darkBadge: 'dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-800',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    badge: 'bg-violet-100 text-violet-800 border-violet-200',
    border: 'border-violet-200',
    accent: 'bg-violet-500',
    gradient: 'from-violet-500 to-violet-600',
    icon: 'text-violet-500',
    progressColor: '[&>div]:bg-violet-500',
    darkBg: 'dark:bg-violet-950/30',
    darkBadge: 'dark:bg-violet-900/50 dark:text-violet-300 dark:border-violet-800',
  },
}

interface HomeViewProps {
  stages: Stage[]
  progress: Record<string, ProgressData>
  onSelectLesson: (stageId: string, lessonId: string) => void
  onShowVocabulary?: () => void
}

export function HomeView({ stages, progress, onSelectLesson, onShowVocabulary }: HomeViewProps) {
  const totalLessons = stages.reduce((sum, s) => sum + s.lessons.length, 0)
  const completedLessons = Object.values(progress).filter((p) => p.completed).length
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  // Track which stages are expanded
  const [expandedStages, setExpandedStages] = useState<Set<string>>(new Set())

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => {
      const next = new Set(prev)
      if (next.has(stageId)) {
        next.delete(stageId)
      } else {
        next.add(stageId)
      }
      return next
    })
  }

  // Recently visited lessons (sorted by lastVisited, top 5)
  const recentlyVisited = useMemo(() => {
    const entries = Object.entries(progress)
      .filter(([, p]) => p.lastVisited)
      .sort((a, b) => {
        const dateA = a[1].lastVisited ? new Date(a[1].lastVisited!).getTime() : 0
        const dateB = b[1].lastVisited ? new Date(b[1].lastVisited!).getTime() : 0
        return dateB - dateA
      })
      .slice(0, 5)

    return entries.map(([lessonId, p]) => {
      let lesson = null
      let stage = null
      for (const s of stages) {
        const found = s.lessons.find((l) => l.id === lessonId)
        if (found) {
          lesson = found
          stage = s
          break
        }
      }
      return { lessonId, lesson, stage, progress: p }
    }).filter((e) => e.lesson && e.stage)
  }, [progress, stages])

  // Find the last visited lesson for "Continue Learning"
  const lastVisitedLesson = useMemo(() => {
    if (recentlyVisited.length === 0) return null
    return recentlyVisited[0]
  }, [recentlyVisited])

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 md:p-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white md:p-12"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        <div className="relative space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm">
              <Sparkles className="mr-1 h-3 w-3" />
              Miễn phí & Mở
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Học Ngữ Pháp Tiếng Anh
          </h1>
          <p className="max-w-xl text-base text-white/80 md:text-lg">
            Lộ trình học ngữ pháp từ cơ bản đến nâng cao, thiết kế riêng cho người Việt.
            Học qua ví dụ thực tế, luyện tập và kiểm tra ngay tại đây.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              <BookOpen className="h-4 w-4" />
              <span>{totalLessons} bài học</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              <Target className="h-4 w-4" />
              <span>4 cấp độ</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              <Trophy className="h-4 w-4" />
              <span>Bài kiểm tra mỗi bài</span>
            </div>
          </div>

          {/* Continue Learning Button */}
          {lastVisitedLesson && lastVisitedLesson.lesson && lastVisitedLesson.stage && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="pt-4"
            >
              <Button
                onClick={() => onSelectLesson(lastVisitedLesson.stage!.id, lastVisitedLesson.lesson!.id)}
                className="bg-white text-slate-900 hover:bg-white/90 gap-2 font-semibold shadow-lg shadow-black/20"
                size="lg"
              >
                <PlayCircle className="h-5 w-5" />
                Tiếp tục học
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Overall Progress */}
      {completedLessons > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <span className="font-semibold">Tiến độ tổng</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {completedLessons}/{totalLessons} bài đã hoàn thành
                </span>
              </div>
              <Progress value={overallProgress} className="h-3 [&>div]:bg-gradient-to-r [&>div]:from-emerald-400 [&>div]:to-emerald-600" />
              <div className="mt-2 text-right text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {overallProgress}%
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recently Visited */}
      {recentlyVisited.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="space-y-3"
        >
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Clock className="h-5 w-5 text-muted-foreground" />
            Đã xem gần đây
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyVisited.map(({ lessonId, lesson, stage, progress: p }) => {
              if (!lesson || !stage) return null
              const colors = stageColorMap[stage.color] || stageColorMap.emerald
              return (
                <motion.div
                  key={lessonId}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={cn(
                      'cursor-pointer transition-shadow hover:shadow-md border',
                      colors.border
                    )}
                    onClick={() => onSelectLesson(stage.id, lesson.id)}
                  >
                    <CardContent className="p-3 flex items-center gap-3">
                      <div className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-md text-white text-xs font-bold shrink-0 bg-gradient-to-br',
                        colors.gradient
                      )}>
                        {stage.level}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{lesson.title}</div>
                        <div className="text-xs text-muted-foreground truncate">{lesson.titleVi}</div>
                      </div>
                      {p.completed && (
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 fill-emerald-500 text-white" />
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Stage Cards - Expandable */}
      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Star className="h-5 w-5 text-amber-500" />
          Lộ trình học
        </h2>
        <div className="space-y-3">
          {stages.map((stage, stageIndex) => {
            const colors = stageColorMap[stage.color] || stageColorMap.emerald
            const stageCompleted = stage.lessons.filter((l) => progress[l.id]?.completed).length
            const stageTotal = stage.lessons.length
            const stageProgress = stageTotal > 0 ? Math.round((stageCompleted / stageTotal) * 100) : 0
            const isExpanded = expandedStages.has(stage.id)

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: stageIndex * 0.08, duration: 0.4 }}
              >
                <Card className={cn('overflow-hidden border transition-shadow hover:shadow-md', colors.border)}>
                  <Collapsible
                    open={isExpanded}
                    onOpenChange={() => toggleStage(stage.id)}
                  >
                    <CollapsibleTrigger asChild>
                      <div className="cursor-pointer">
                        <CardHeader className={cn('pb-3', colors.bg, colors.darkBg)}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                'flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-white font-bold text-sm',
                                colors.gradient
                              )}>
                                {stage.level}
                              </div>
                              <div className="text-left">
                                <CardTitle className="text-base">{stage.titleVi}</CardTitle>
                                <CardDescription>{stage.lessons.length} bài học</CardDescription>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={cn('text-sm font-medium hidden sm:inline', colors.text)}>
                                {stageCompleted}/{stageTotal} bài
                              </span>
                              {isExpanded ? (
                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                              ) : (
                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                              )}
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-3 pb-3 space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className={cn('font-medium', colors.text)}>
                              {stageCompleted}/{stageTotal} bài
                            </span>
                            <span className="text-muted-foreground">{stageProgress}%</span>
                          </div>
                          <Progress
                            value={stageProgress}
                            className={cn('h-1.5', colors.progressColor)}
                          />
                          {/* Quick preview when collapsed */}
                          {!isExpanded && (
                            <div className="space-y-1">
                              {stage.lessons.slice(0, 3).map((lesson) => {
                                const isDone = progress[lesson.id]?.completed
                                return (
                                  <div
                                    key={lesson.id}
                                    className="flex items-center gap-2 text-xs text-muted-foreground"
                                  >
                                    {isDone ? (
                                      <CheckCircle className="h-3 w-3 text-emerald-500 shrink-0" />
                                    ) : (
                                      <div className="h-3 w-3 rounded-full border shrink-0" />
                                    )}
                                    <span className={cn(isDone && 'line-through')}>{lesson.title}</span>
                                  </div>
                                )
                              })}
                              {stage.lessons.length > 3 && (
                                <div className="text-xs text-muted-foreground pl-5">
                                  +{stage.lessons.length - 3} bài khác...
                                </div>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="border-t px-6 pb-4 pt-3">
                        <div className="space-y-1">
                          {stage.lessons.map((lesson) => {
                            const isDone = progress[lesson.id]?.completed
                            const isBookmarked = progress[lesson.id]?.bookmarked
                            return (
                              <motion.button
                                key={lesson.id}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onSelectLesson(stage.id, lesson.id)}
                                className={cn(
                                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted/60',
                                  isDone && 'opacity-70'
                                )}
                              >
                                <div className={cn(
                                  'flex h-6 w-6 items-center justify-center rounded-full border-2 shrink-0 transition-colors',
                                  isDone
                                    ? 'border-emerald-500 bg-emerald-500 text-white'
                                    : cn('border-muted-foreground/30', colors.border)
                                )}>
                                  {isDone ? (
                                    <CheckCircle className="h-3.5 w-3.5 fill-white text-emerald-500" />
                                  ) : (
                                    <span className="text-xs font-medium text-muted-foreground">{stage.lessons.indexOf(lesson) + 1}</span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={cn('font-medium truncate', isDone && 'line-through')}>
                                    {lesson.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground truncate">
                                    {lesson.titleVi}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {isBookmarked && (
                                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                  )}
                                  {progress[lesson.id]?.quizScore !== null && progress[lesson.id]?.quizScore !== undefined && (
                                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-5">
                                      {progress[lesson.id]!.quizScore}%
                                    </Badge>
                                  )}
                                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                                </div>
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* TOEIC Vocabulary Section */}
      {onShowVocabulary && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <BookMarked className="h-5 w-5 text-teal-500" />
              Từ vựng TOEIC
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={onShowVocabulary}
              className="gap-1.5"
            >
              Xem tất cả
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground -mt-2">
            600 từ vựng TOEIC thông dụng theo 20 chủ đề
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {toeicVocabulary.slice(0, 4).map((topic, index) => {
              const borderColors = ['border-l-emerald-500', 'border-l-amber-500', 'border-l-rose-500', 'border-l-violet-500']
              const textColors = ['text-emerald-600 dark:text-emerald-400', 'text-amber-600 dark:text-amber-400', 'text-rose-600 dark:text-rose-400', 'text-violet-600 dark:text-violet-400']
              const bgColors = ['bg-emerald-50 dark:bg-emerald-950/30', 'bg-amber-50 dark:bg-amber-950/30', 'bg-rose-50 dark:bg-rose-950/30', 'bg-violet-50 dark:bg-violet-950/30']
              return (
                <motion.div
                  key={topic.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={cn('border-l-4 cursor-pointer transition-shadow hover:shadow-md', borderColors[index])}
                    onClick={onShowVocabulary}
                  >
                    <CardHeader className={cn('pb-2', bgColors[index])}>
                      <CardTitle className="text-sm font-semibold">{topic.name}</CardTitle>
                      <p className={cn('text-xs', textColors[index])}>{topic.nameVi}</p>
                    </CardHeader>
                    <CardContent className="pt-2 pb-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{topic.words.length} từ vựng</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={onShowVocabulary}
              className="text-muted-foreground gap-1.5"
            >
              Xem thêm 16 chủ đề khác
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* Quick Stats */}
      <Separator />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { value: completedLessons, label: 'Đã hoàn thành', color: 'text-emerald-600 dark:text-emerald-400' },
          { value: Object.values(progress).filter((p) => p.bookmarked).length, label: 'Đã lưu', color: 'text-amber-600 dark:text-amber-400' },
          { value: Object.values(progress).filter((p) => p.quizScore !== null && p.quizScore !== undefined).length, label: 'Bài đã kiểm tra', color: 'text-rose-600 dark:text-rose-400' },
          { value: Object.values(progress).filter((p) => p.quizScore && p.quizScore >= 80).length, label: 'Điểm ≥ 80%', color: 'text-violet-600 dark:text-violet-400' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <div className="rounded-xl border bg-card p-4 text-center">
              <div className={cn('text-2xl font-bold', stat.color)}>{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
