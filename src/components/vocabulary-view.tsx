'use client'

import { useState, useMemo } from 'react'
import type { VocabWord, VocabTopic } from '@/lib/grammar-types'
import { toeicVocabulary } from '@/lib/toeic-vocabulary'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronRight,
  Volume2,
  CheckCircle,
  GraduationCap,
  ArrowLeft,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const borderColors = [
  'border-l-emerald-500',
  'border-l-amber-500',
  'border-l-rose-500',
  'border-l-violet-500',
]

const borderAccentColors = [
  'text-emerald-600 dark:text-emerald-400',
  'text-amber-600 dark:text-amber-400',
  'text-rose-600 dark:text-rose-400',
  'text-violet-600 dark:text-violet-400',
]

const bgColors = [
  'bg-emerald-50 dark:bg-emerald-950/30',
  'bg-amber-50 dark:bg-amber-950/30',
  'bg-rose-50 dark:bg-rose-950/30',
  'bg-violet-50 dark:bg-violet-950/30',
]

const badgeColors = [
  'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
  'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
]

interface VocabularyViewProps {
  onSelectLesson?: (stageId: string, lessonId: string) => void
  onGoHome?: () => void
}

export function VocabularyView({ onGoHome }: VocabularyViewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set())
  const [expandedWords, setExpandedWords] = useState<Set<string>>(new Set())
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set())

  const allTopics = toeicVocabulary

  // Filter topics and words based on search
  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return allTopics

    const query = searchQuery.toLowerCase().trim()
    return allTopics
      .map((topic) => {
        const filteredWords = topic.words.filter(
          (w) =>
            w.word.toLowerCase().includes(query) ||
            w.meaning.toLowerCase().includes(query) ||
            w.partOfSpeech.toLowerCase().includes(query)
        )
        if (filteredWords.length > 0) {
          return { ...topic, words: filteredWords }
        }
        return null
      })
      .filter((t): t is VocabTopic & { words: VocabWord[] } => t !== null)
  }, [searchQuery, allTopics])

  const totalWords = allTopics.reduce((sum, t) => sum + t.words.length, 0)
  const learnedCount = learnedWords.size

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev)
      if (next.has(topicId)) {
        next.delete(topicId)
      } else {
        next.add(topicId)
      }
      return next
    })
  }

  const toggleWord = (wordId: string) => {
    setExpandedWords((prev) => {
      const next = new Set(prev)
      if (next.has(wordId)) {
        next.delete(wordId)
      } else {
        next.add(wordId)
      }
      return next
    })
  }

  const toggleLearned = (wordId: string) => {
    setLearnedWords((prev) => {
      const next = new Set(prev)
      if (next.has(wordId)) {
        next.delete(wordId)
      } else {
        next.add(wordId)
      }
      return next
    })
  }

  const highlightWord = (sentence: string, word: string) => {
    const regex = new RegExp(`(${word}\\w*)`, 'gi')
    const parts = sentence.split(regex)
    return parts.map((part, i) =>
      regex.test(part) ? (
        <strong key={i} className="text-primary font-semibold">
          {part}
        </strong>
      ) : (
        part
      )
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-4">
          {onGoHome && (
            <Button variant="ghost" size="icon" onClick={onGoHome} className="shrink-0">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Trang chủ</span>
            </Button>
          )}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shrink-0">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight">Từ vựng TOEIC</h1>
              <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                {totalWords} từ
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              20 chủ đề thi TOEIC thường gặp
            </p>
          </div>
        </div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm từ vựng (tiếng Anh hoặc tiếng Việt)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {searchQuery.trim() && (
          <p className="text-xs text-muted-foreground mt-1.5">
            Tìm thấy {filteredTopics.reduce((sum, t) => sum + t.words.length, 0)} từ trong {filteredTopics.length} chủ đề
          </p>
        )}
      </motion.div>

      {/* Topic Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredTopics.map((topic, index) => {
          const colorIndex = index % 4
          const isExpanded = expandedTopics.has(topic.id)
          const topicLearned = topic.words.filter((w) => learnedWords.has(w.id)).length

          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03, duration: 0.3 }}
              className={cn(
                // On mobile: full width. On sm+: half width.
                // When expanded, span full width
                isExpanded && 'sm:col-span-2'
              )}
            >
              <Card
                className={cn(
                  'border-l-4 overflow-hidden transition-shadow hover:shadow-md cursor-pointer',
                  borderColors[colorIndex]
                )}
                onClick={() => toggleTopic(topic.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-sm font-semibold leading-tight">
                        {topic.name}
                      </CardTitle>
                      <p className={cn('text-xs mt-0.5', borderAccentColors[colorIndex])}>
                        {topic.nameVi}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <Badge variant="secondary" className="text-[11px] px-2">
                        {topic.words.length} từ
                      </Badge>
                      {topicLearned > 0 && (
                        <Badge className={cn('text-[11px] px-2', badgeColors[colorIndex])}>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {topicLearned}
                        </Badge>
                      )}
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CardContent className="pt-0 pb-4">
                        <Separator className="mb-3" />
                        <ScrollArea className="max-h-96">
                          <div className="space-y-2 pr-2">
                            {topic.words.map((word) => {
                              const isWordExpanded = expandedWords.has(word.id)
                              const isWordLearned = learnedWords.has(word.id)

                              return (
                                <div key={word.id}>
                                  <motion.button
                                    whileHover={{ x: 2 }}
                                    whileTap={{ scale: 0.99 }}
                                    onClick={() => toggleWord(word.id)}
                                    className={cn(
                                      'w-full text-left rounded-lg p-3 transition-colors hover:bg-muted/50',
                                      isWordLearned && 'bg-emerald-50/50 dark:bg-emerald-950/20'
                                    )}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2 min-w-0">
                                        {isWordLearned ? (
                                          <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 fill-emerald-500 text-white" />
                                        ) : (
                                          <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/30 shrink-0" />
                                        )}
                                        <div className="min-w-0">
                                          <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="font-semibold text-sm">{word.word}</span>
                                            <span className="text-xs text-muted-foreground">
                                              {word.phonetic}
                                            </span>
                                            <Badge
                                              variant="outline"
                                              className="text-[10px] px-1.5 py-0 h-4"
                                            >
                                              {word.partOfSpeech}
                                            </Badge>
                                          </div>
                                          {!isWordExpanded && (
                                            <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                                              {word.meaning}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                      {isWordExpanded ? (
                                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                      ) : (
                                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                      )}
                                    </div>
                                  </motion.button>

                                  <AnimatePresence>
                                    {isWordExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                                        className="overflow-hidden"
                                      >
                                        <div className={cn('ml-6 mr-2 mb-2 rounded-lg p-4 border', bgColors[colorIndex])}>
                                          <div className="flex items-center gap-2 mb-2">
                                            <span className="text-lg font-bold">{word.word}</span>
                                            <span className="text-sm text-muted-foreground">
                                              {word.phonetic}
                                            </span>
                                            <Badge className={cn('text-[11px] px-2', badgeColors[colorIndex])}>
                                              {word.partOfSpeech}
                                            </Badge>
                                          </div>
                                          <p className="font-semibold text-sm mb-3">
                                            {word.meaning}
                                          </p>
                                          <div className="space-y-2">
                                            <div>
                                              <div className="flex items-center gap-1 mb-1">
                                                <Volume2 className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs font-medium text-muted-foreground">
                                                  Ví dụ:
                                                </span>
                                              </div>
                                              <p className="text-sm leading-relaxed">
                                                {highlightWord(word.example, word.word)}
                                              </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground italic">
                                              {word.exampleVi}
                                            </p>
                                          </div>
                                          <Button
                                            size="sm"
                                            variant={isWordLearned ? 'default' : 'outline'}
                                            className={cn(
                                              'mt-3 gap-1.5 text-xs',
                                              isWordLearned &&
                                                'bg-emerald-600 hover:bg-emerald-700 text-white'
                                            )}
                                            onClick={(e) => {
                                              e.stopPropagation()
                                              toggleLearned(word.id)
                                            }}
                                          >
                                            <CheckCircle className="h-3.5 w-3.5" />
                                            {isWordLearned ? 'Đã học ✓' : 'Đánh dấu đã học'}
                                          </Button>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              )
                            })}
                          </div>
                        </ScrollArea>
                      </CardContent>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Stats at bottom */}
      <Separator />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="flex items-center justify-between rounded-xl border bg-card p-4"
      >
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm font-medium">Tiến độ học từ vựng</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {learnedCount}
              <span className="text-sm font-normal text-muted-foreground">/{totalWords}</span>
            </div>
            <p className="text-xs text-muted-foreground">từ đã học</p>
          </div>
          <div className="h-10 w-10 rounded-full border-4 border-muted flex items-center justify-center">
            <span className="text-xs font-bold">
              {totalWords > 0 ? Math.round((learnedCount / totalWords) * 100) : 0}%
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
