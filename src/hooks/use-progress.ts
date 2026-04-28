'use client'

import { useState, useEffect, useCallback } from 'react'

export interface ProgressData {
  id?: string
  sessionId: string
  lessonId: string
  completed: boolean
  bookmarked: boolean
  quizScore: number | null
  lastVisited: string | null
}

function getSessionId(): string {
  if (typeof window === 'undefined') return ''
  let sessionId = localStorage.getItem('grammar-session-id')
  if (!sessionId) {
    sessionId = 'session-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9)
    localStorage.setItem('grammar-session-id', sessionId)
  }
  return sessionId
}

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, ProgressData>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [sessionId, setSessionId] = useState('')

  useEffect(() => {
    const sid = getSessionId()
    setSessionId(sid)
  }, [])

  useEffect(() => {
    if (!sessionId) return

    async function fetchProgress() {
      try {
        setIsLoading(true)
        const res = await fetch(`/api/progress?sessionId=${sessionId}`)
        if (res.ok) {
          const data: ProgressData[] = await res.json()
          const map: Record<string, ProgressData> = {}
          for (const item of data) {
            map[item.lessonId] = item
          }
          setProgress(map)
        }
      } catch (err) {
        console.error('Failed to fetch progress:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProgress()
  }, [sessionId])

  const markComplete = useCallback(
    async (lessonId: string) => {
      if (!sessionId) return
      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, lessonId, completed: true }),
        })
        if (res.ok) {
          const data: ProgressData = await res.json()
          setProgress((prev) => ({ ...prev, [lessonId]: data }))
        }
      } catch (err) {
        console.error('Failed to mark complete:', err)
      }
    },
    [sessionId]
  )

  const toggleBookmark = useCallback(
    async (lessonId: string) => {
      if (!sessionId) return
      const current = progress[lessonId]
      const newBookmarked = current ? !current.bookmarked : true
      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, lessonId, bookmarked: newBookmarked }),
        })
        if (res.ok) {
          const data: ProgressData = await res.json()
          setProgress((prev) => ({ ...prev, [lessonId]: data }))
        }
      } catch (err) {
        console.error('Failed to toggle bookmark:', err)
      }
    },
    [sessionId, progress]
  )

  const saveQuizScore = useCallback(
    async (lessonId: string, score: number) => {
      if (!sessionId) return
      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, lessonId, quizScore: score }),
        })
        if (res.ok) {
          const data: ProgressData = await res.json()
          setProgress((prev) => ({ ...prev, [lessonId]: data }))
        }
      } catch (err) {
        console.error('Failed to save quiz score:', err)
      }
    },
    [sessionId]
  )

  const getProgress = useCallback(
    (lessonId: string): ProgressData | undefined => {
      return progress[lessonId]
    },
    [progress]
  )

  return {
    progress,
    isLoading,
    markComplete,
    toggleBookmark,
    saveQuizScore,
    getProgress,
  }
}
