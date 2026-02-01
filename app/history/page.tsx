import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function History() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch user's attempts with snippet details
  const { data: attempts, error } = await supabase
    .from('attempts')
    .select(`
      *,
      snippets (
        title,
        language,
        difficulty,
        mode
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] p-4">
      <div className="max-w-6xl mx-auto fade-in-up">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold mb-2 text-[var(--accent-black)]">Practice History</h1>
            <p className="text-[var(--accent-gray)]">Review your past attempts and progress</p>
          </div>
          <Link href="/dashboard" className="btn btn-secondary">Dashboard</Link>
        </div>
        {!attempts || attempts.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-[var(--accent-gray)] mb-4">No practice attempts yet</p>
            <Link href="/practice" className="btn btn-primary inline-block">Start Practicing</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {attempts.map((attempt: any) => (
              <div key={attempt.id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold mb-1 text-[var(--accent-black)]">{attempt.snippets?.title || 'Code Snippet'}</h3>
                    <div className="flex gap-2 text-sm">
                      <span className="pill">{attempt.snippets?.language}</span>
                      <span className="pill">{attempt.snippets?.difficulty}</span>
                      <span className="pill">{attempt.snippets?.mode}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${attempt.score >= 80 ? 'text-green-500' : attempt.score >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>{attempt.score}%</div>
                    <div className="text-xs text-[var(--accent-gray)]">{new Date(attempt.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
                <div className="border-t border-[var(--accent-border)] pt-3 mt-3">
                  <p className="text-sm text-[var(--accent-gray)] mb-2"><strong className="text-[var(--accent-black)]">Your answer:</strong></p>
                  <p className="text-sm bg-[var(--bg-tertiary)] p-3 rounded mb-3 whitespace-pre-wrap">{attempt.user_answer}</p>
                  <p className="text-sm text-[var(--accent-gray)] mb-2"><strong className="text-[var(--accent-black)]">Feedback:</strong></p>
                  <p className="text-sm bg-[var(--bg-tertiary)] p-3 rounded whitespace-pre-wrap">{attempt.feedback}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
