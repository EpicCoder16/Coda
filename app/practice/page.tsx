'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import CodeBlock from '@/components/CodeBlock'

export default function Practice() {
  const [language, setLanguage] = useState('python')
  const [difficulty, setDifficulty] = useState('easy')
  const [mode, setMode] = useState('explain')
  const [snippet, setSnippet] = useState<any>(null)
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  const fetchSnippet = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/snippets/random?language=${language}&difficulty=${difficulty}&mode=${mode}`)
      const data = await res.json()
      setSnippet(data)
      setAnswer('')
    } catch (error) {
      console.error('Error fetching snippet:', error)
    }
    setLoading(false)
  }

  const handleSubmit = async () => {
    if (!answer.trim() || !snippet) return
    setSubmitting(true)
    try {
      const gradeRes = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: snippet.code,
          expected_answer: snippet.expected_answer,
          user_answer: answer,
          mode: snippet.mode,
        }),
      })
      const gradeData = await gradeRes.json()
      await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          snippet_id: snippet.id,
          user_answer: answer,
          score: gradeData.score,
          feedback: gradeData.feedback,
        }),
      })
      router.push(`/result?score=${gradeData.score}&feedback=${encodeURIComponent(gradeData.feedback)}`)
    } catch (error) {
      console.error('Error submitting answer:', error)
      alert('Error submitting answer. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] p-4">
      <div className="max-w-4xl mx-auto fade-in-up">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold mb-2 text-[var(--accent-black)]">Practice</h1>
          <p className="text-[var(--accent-gray)]">Configure your challenge and start practicing</p>
        </div>
        {!snippet ? (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm mb-2 text-[var(--accent-gray)]">Language</label>
                <select value={language} onChange={e => setLanguage(e.target.value)} className="select">
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2 text-[var(--accent-gray)]">Difficulty</label>
                <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="select">
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2 text-[var(--accent-gray)]">Mode</label>
                <select value={mode} onChange={e => setMode(e.target.value)} className="select">
                  <option value="explain">Explain</option>
                  <option value="predict">Predict</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary w-full" onClick={fetchSnippet} disabled={loading}>
              {loading ? 'Loading...' : 'Start Practice'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="card">
              <div className="mb-4">
                <span className="pill mr-2">{snippet.language}</span>
                <span className="pill mr-2">{snippet.difficulty}</span>
                <span className="pill">{snippet.mode}</span>
              </div>
              <CodeBlock code={snippet.code} language={snippet.language} />
            </div>
            <div>
              <label className="block text-sm mb-2 text-[var(--accent-gray)]">{mode === 'explain' ? 'Explain what this code does:' : 'What is the output of this code?'}</label>
              <textarea value={answer} onChange={e => setAnswer(e.target.value)} className="input" rows={5} disabled={submitting} />
            </div>
            <div className="flex gap-4">
              <button className="btn btn-primary flex-1" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
              <button className="btn btn-secondary flex-1" onClick={() => setSnippet(null)} disabled={submitting}>
                New Challenge
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
