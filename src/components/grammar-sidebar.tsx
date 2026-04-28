'use client'

import { useState, useMemo } from 'react'
import type { Stage } from '@/lib/grammar-types'
import type { ProgressData } from '@/hooks/use-progress'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  BookOpen,
  Bookmark,
  CheckCircle,
  Search,
  GraduationCap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const stageColorMap: Record<string, { border: string; bg: string; text: string; badge: string; hover: string }> = {
  emerald: {
    border: 'border-l-emerald-500',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    hover: 'hover:bg-emerald-50',
  },
  amber: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    hover: 'hover:bg-amber-50',
  },
  rose: {
    border: 'border-l-rose-500',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    hover: 'hover:bg-rose-50',
  },
  violet: {
    border: 'border-l-violet-500',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    badge: 'bg-violet-100 text-violet-800 border-violet-200',
    hover: 'hover:bg-violet-50',
  },
}

interface GrammarSidebarProps {
  stages: Stage[]
  activeLessonId: string | null
  onSelectLesson: (stageId: string, lessonId: string) => void
  progress: Record<string, ProgressData>
}

export function GrammarSidebar({
  stages,
  activeLessonId,
  onSelectLesson,
  progress,
}: GrammarSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredStages = useMemo(() => {
    if (!searchQuery.trim()) return stages

    const query = searchQuery.toLowerCase()
    return stages
      .map((stage) => ({
        ...stage,
        lessons: stage.lessons.filter(
          (lesson) =>
            lesson.title.toLowerCase().includes(query) ||
            lesson.titleVi.toLowerCase().includes(query)
        ),
      }))
      .filter((stage) => stage.lessons.length > 0)
  }, [stages, searchQuery])

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b px-4 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight">English Grammar</h1>
          <p className="text-xs text-muted-foreground">Học ngữ pháp tiếng Anh</p>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 pt-3 pb-1">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Tìm bài học..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
      </div>

      {/* Stages List */}
      <ScrollArea className="flex-1 px-2">
        <div className="py-2">
          <Accordion
            type="multiple"
            defaultValue={stages.map((s) => s.id)}
            className="w-full"
          >
            {filteredStages.map((stage) => {
              const colors = stageColorMap[stage.color] || stageColorMap.emerald
              const completedCount = stage.lessons.filter(
                (l) => progress[l.id]?.completed
              ).length
              const totalCount = stage.lessons.length

              return (
                <AccordionItem key={stage.id} value={stage.id} className="border-b-0">
                  <AccordionTrigger className="py-2.5 px-2 hover:no-underline rounded-md">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div
                        className={cn(
                          'flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold shrink-0',
                          colors.bg,
                          colors.text
                        )}
                      >
                        {stage.level}
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <div className="text-sm font-medium truncate">{stage.titleVi}</div>
                        <div className="text-xs text-muted-foreground">
                          {completedCount}/{totalCount} bài
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-1">
                    <div className="space-y-0.5">
                      {stage.lessons.map((lesson) => {
                        const isActive = activeLessonId === lesson.id
                        const isCompleted = progress[lesson.id]?.completed
                        const isBookmarked = progress[lesson.id]?.bookmarked

                        return (
                          <button
                            key={lesson.id}
                            onClick={() => onSelectLesson(stage.id, lesson.id)}
                            className={cn(
                              'flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm transition-colors border-l-[3px]',
                              colors.border,
                              isActive
                                ? cn(colors.bg, colors.text, 'font-medium')
                                : cn('text-foreground/80', colors.hover),
                              isCompleted && !isActive && 'text-emerald-700'
                            )}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="truncate text-sm">{lesson.title}</div>
                              <div
                                className={cn(
                                  'truncate text-xs',
                                  isActive ? 'text-current/70' : 'text-muted-foreground'
                                )}
                              >
                                {lesson.titleVi}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {isBookmarked && (
                                <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                              )}
                              {isCompleted && (
                                <CheckCircle className="h-3.5 w-3.5 fill-emerald-500 text-white" />
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5" />
          <span>
            {Object.values(progress).filter((p) => p.completed).length} /{' '}
            {stages.reduce((sum, s) => sum + s.lessons.length, 0)} bài đã hoàn thành
          </span>
        </div>
      </div>
    </div>
  )
}
