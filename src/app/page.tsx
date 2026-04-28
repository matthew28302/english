'use client'

import { useState, useCallback, useMemo } from 'react'
import { grammarData } from '@/lib/grammar-data'
import { useProgress } from '@/hooks/use-progress'
import { GrammarSidebar } from '@/components/grammar-sidebar'
import { LessonView } from '@/components/lesson-view'
import { HomeView } from '@/components/home-view'
import { VocabularyView } from '@/components/vocabulary-view'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import {
  BookOpen,
  BookMarked,
  GraduationCap,
  Home,
  Menu,
  Trophy,
} from 'lucide-react'

export default function HomePage() {
  const { progress, isLoading, markComplete, toggleBookmark, saveQuizScore, getProgress } = useProgress()
  const [activeStageId, setActiveStageId] = useState<string | null>(null)
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showVocabulary, setShowVocabulary] = useState(false)

  const activeStage = useMemo(() => {
    if (!activeStageId) return null
    return grammarData.find((s) => s.id === activeStageId) ?? null
  }, [activeStageId])

  const activeLesson = useMemo(() => {
    if (!activeLessonId || !activeStage) return null
    return activeStage.lessons.find((l) => l.id === activeLessonId) ?? null
  }, [activeLessonId, activeStage])

  // Calculate current lesson index and prev/next availability
  const currentLessonIndex = useMemo(() => {
    if (!activeStage || !activeLessonId) return undefined
    const idx = activeStage.lessons.findIndex((l) => l.id === activeLessonId)
    return idx >= 0 ? idx : undefined
  }, [activeStage, activeLessonId])

  const totalLessonsInStage = activeStage?.lessons.length

  const hasPrevLesson = currentLessonIndex !== undefined && currentLessonIndex > 0
  const hasNextLesson = currentLessonIndex !== undefined && activeStage && currentLessonIndex < activeStage.lessons.length - 1

  const handleSelectLesson = useCallback((stageId: string, lessonId: string) => {
    setActiveStageId(stageId)
    setActiveLessonId(lessonId)
    setShowVocabulary(false)
    setSidebarOpen(false)
  }, [])

  const handleGoHome = useCallback(() => {
    setActiveStageId(null)
    setActiveLessonId(null)
    setShowVocabulary(false)
  }, [])

  const handleShowVocabulary = useCallback(() => {
    setActiveStageId(null)
    setActiveLessonId(null)
    setShowVocabulary(true)
  }, [])

  const handleNavigateLesson = useCallback((direction: 'prev' | 'next') => {
    if (!activeStage || currentLessonIndex === undefined) return
    const newIndex = direction === 'prev' ? currentLessonIndex - 1 : currentLessonIndex + 1
    if (newIndex >= 0 && newIndex < activeStage.lessons.length) {
      setActiveLessonId(activeStage.lessons[newIndex].id)
    }
  }, [activeStage, currentLessonIndex])

  const totalLessons = grammarData.reduce((sum, s) => sum + s.lessons.length, 0)
  const completedLessons = Object.values(progress).filter((p) => p.completed).length

  const sidebarContent = (
    <GrammarSidebar
      stages={grammarData}
      activeLessonId={activeLessonId}
      onSelectLesson={handleSelectLesson}
      progress={progress}
    />
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header with gradient */}
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b bg-gradient-to-r from-background via-background to-muted/50 backdrop-blur-sm px-4 py-3">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden shrink-0"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Mở menu</span>
        </Button>

        {/* Logo (mobile only) */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm">Grammar</span>
        </div>

        {/* Desktop title / breadcrumb area */}
        <div className="hidden md:flex items-center gap-2 flex-1">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {activeLesson ? (
              <>
                {activeStage?.level} - {activeStage?.titleVi}
                <span className="mx-2">/</span>
                <span className="text-foreground font-medium">{activeLesson.title}</span>
              </>
            ) : showVocabulary ? (
              <span className="text-foreground font-medium">Từ vựng TOEIC</span>
            ) : (
              'Học Ngữ Pháp Tiếng Anh'
            )}
          </span>
        </div>

        {/* Progress stats & actions */}
        <div className="flex items-center gap-2 ml-auto">
          {!isLoading && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden sm:inline">
                {completedLessons}/{totalLessons} hoàn thành
              </span>
              <span className="sm:hidden">
                {completedLessons}/{totalLessons}
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShowVocabulary}
            className={cn('gap-1.5', showVocabulary && 'bg-muted')}
          >
            <BookMarked className="h-4 w-4" />
            <span className="hidden sm:inline">Từ vựng</span>
          </Button>
          <ThemeToggle />
          {(activeLesson || showVocabulary) && (
            <Button variant="ghost" size="sm" onClick={handleGoHome} className="gap-1.5">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Button>
          )}
        </div>
      </header>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-72 lg:w-80 border-r bg-background shrink-0">
          {sidebarContent}
        </aside>

        {/* Mobile sidebar (Sheet) */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <SheetTitle className="sr-only">Danh sách bài học</SheetTitle>
            {sidebarContent}
          </SheetContent>
        </Sheet>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {activeLesson && activeStage ? (
            <LessonView
              key={activeLesson.id}
              lesson={activeLesson}
              stage={activeStage}
              progress={getProgress(activeLesson.id)}
              onMarkComplete={markComplete}
              onToggleBookmark={toggleBookmark}
              onSaveQuizScore={saveQuizScore}
              onGoHome={handleGoHome}
              onNavigateLesson={handleNavigateLesson}
              hasPrevLesson={hasPrevLesson}
              hasNextLesson={hasNextLesson}
              currentLessonIndex={currentLessonIndex}
              totalLessonsInStage={totalLessonsInStage}
            />
          ) : showVocabulary ? (
            <VocabularyView onGoHome={handleGoHome} />
          ) : (
            <HomeView
              stages={grammarData}
              progress={progress}
              onSelectLesson={handleSelectLesson}
              onShowVocabulary={handleShowVocabulary}
            />
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t bg-muted/30 px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>English Grammar Learning</span>
            <span className="hidden sm:inline">· Học Ngữ Pháp Tiếng Anh</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">4 cấp độ · {totalLessons} bài học</span>
            <span className="sm:hidden">{totalLessons} bài</span>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hidden md:inline hover:text-foreground transition-colors">Về chúng tôi</a>
            <a href="#" className="hidden md:inline hover:text-foreground transition-colors">Liên hệ</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
