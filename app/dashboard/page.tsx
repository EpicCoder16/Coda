import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import LogoutButton from '@/components/LogoutButton'

export default async function Dashboard() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get user's stats
  const { data: attempts, error } = await supabase
    .from('attempts')
    .select('score')
    .eq('user_id', user.id)

  const totalAttempts = attempts?.length || 0
  const avgScore =
    attempts && attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length)
      : 0

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] p-4">
      <div className="max-w-4xl mx-auto fade-in-up">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--accent-black)]" style={{fontFamily: 'Inter, sans-serif'}}>CODA</h1>
          <LogoutButton />
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 text-[var(--accent-black)]">Welcome back!</h2>
          <p className="text-[var(--accent-gray)]">{user.email}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="card">
            <div className="text-3xl font-bold text-[var(--accent-black)] mb-2">{totalAttempts}</div>
            <div className="text-[var(--accent-gray)]">Total Attempts</div>
          </div>
          <div className="card">
            <div className="text-3xl font-bold text-[var(--accent-black)] mb-2">{avgScore}%</div>
            <div className="text-[var(--accent-gray)]">Average Score</div>
          </div>
        </div>
        <div className="grid gap-4">
          <Link href="/practice" className="card hover:border-[var(--accent-black)] transition-colors cursor-pointer">
            <h3 className="text-xl font-bold mb-2 text-[var(--accent-black)]">🚀 Start Practice</h3>
            <p className="text-[var(--accent-gray)]">Begin a new coding challenge</p>
          </Link>
          <Link href="/history" className="card hover:border-[var(--accent-black)] transition-colors cursor-pointer">
            <h3 className="text-xl font-bold mb-2 text-[var(--accent-black)]">📊 View History</h3>
            <p className="text-[var(--accent-gray)]">See your past attempts and progress</p>
          </Link>
        </div>
      </div>
    </main>
  )
}
