import { gradeAnswer } from '@/lib/openrouter'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { code, expected_answer, user_answer, mode } = body

    if (!code || !expected_answer || !user_answer || !mode) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await gradeAnswer({
      code,
      expected_answer,
      user_answer,
      mode,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error in grade API:', error)
    return NextResponse.json(
      { error: 'Failed to grade answer' },
      { status: 500 }
    )
  }
}
