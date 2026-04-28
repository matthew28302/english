import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/progress?sessionId=xxx
 * Get all progress records for a given session.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const sessionId = searchParams.get('sessionId')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId query parameter is required' },
        { status: 400 }
      )
    }

    const progress = await db.userProgress.findMany({
      where: { sessionId },
      orderBy: { lastVisited: 'desc' },
    })

    return NextResponse.json(progress)
  } catch (error) {
    console.error('GET /api/progress error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/progress
 * Save or update a progress record (upsert by sessionId + lessonId).
 *
 * Body: { sessionId, lessonId, completed?, bookmarked?, quizScore? }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, lessonId, completed, bookmarked, quizScore } = body

    if (!sessionId || !lessonId) {
      return NextResponse.json(
        { error: 'sessionId and lessonId are required' },
        { status: 400 }
      )
    }

    if (quizScore !== undefined && (quizScore < 0 || quizScore > 100)) {
      return NextResponse.json(
        { error: 'quizScore must be between 0 and 100' },
        { status: 400 }
      )
    }

    // Build the update data object with only provided fields
    const updateData: Record<string, unknown> = {
      lastVisited: new Date(),
    }
    if (completed !== undefined) updateData.completed = completed
    if (bookmarked !== undefined) updateData.bookmarked = bookmarked
    if (quizScore !== undefined) updateData.quizScore = quizScore

    // Build the create data object with defaults
    const createData: Record<string, unknown> = {
      sessionId,
      lessonId,
      completed: completed ?? false,
      bookmarked: bookmarked ?? false,
      quizScore: quizScore ?? null,
      lastVisited: new Date(),
    }

    const progress = await db.userProgress.upsert({
      where: {
        sessionId_lessonId: { sessionId, lessonId },
      },
      update: updateData,
      create: createData,
    })

    return NextResponse.json(progress)
  } catch (error) {
    console.error('POST /api/progress error:', error)
    return NextResponse.json(
      { error: 'Failed to save progress' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/progress
 * Remove a progress record.
 *
 * Body: { sessionId, lessonId }
 */
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, lessonId } = body

    if (!sessionId || !lessonId) {
      return NextResponse.json(
        { error: 'sessionId and lessonId are required' },
        { status: 400 }
      )
    }

    const existing = await db.userProgress.findUnique({
      where: {
        sessionId_lessonId: { sessionId, lessonId },
      },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Progress record not found' },
        { status: 404 }
      )
    }

    await db.userProgress.delete({
      where: {
        sessionId_lessonId: { sessionId, lessonId },
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/progress error:', error)
    return NextResponse.json(
      { error: 'Failed to delete progress' },
      { status: 500 }
    )
  }
}
