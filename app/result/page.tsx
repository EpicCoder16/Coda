'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function ResultContent() {
  const searchParams = useSearchParams()
  const score = parseInt(searchParams.get('score') || '0')
  const feedback = searchParams.get('feedback') || 'No feedback available'

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getScoreEmoji = (score: number) => {
    if (score >= 90) return '🎉'
    if (score >= 80) return '🌟'
    if (score >= 70) return '👍'
    if (score >= 60) return '📈'
    return '💪'
  }

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] p-4">
      <div className="max-w-2xl mx-auto fade-in-up">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{getScoreEmoji(score)}</div>
          <h1 className="text-4xl font-extrabold mb-2">
            <span className={getScoreColor(score)}>{score}%</span>
          </h1>
          <p className="text-[var(--accent-gray)]">
            {score >= 80
              ? 'Excellent work!'
              : score >= 60
              ? 'Good effort!'
              : 'Keep practicing!'}
          </p>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4 text-[var(--accent-black)]">
            Feedback
          </h2>
          <p className="text-[var(--accent-gray)] leading-relaxed whitespace-pre-wrap">
            {feedback}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/practice" className="btn btn-primary text-center">
            Try Another
          </Link>
          <Link href="/history" className="btn btn-secondary text-center">
            View History
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function Result() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[var(--bg-primary)] p-4 flex items-center justify-center">
          <div className="text-[var(--accent-gray)]">Loading...</div>
        </main>
      }
    >
      <ResultContent />
    </Suspense>
  )
}
