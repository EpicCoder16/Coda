'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}/dashboard` },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] px-4">
      <div className="max-w-md w-full fade-in-up card shadow-lg border border-[var(--accent-border)]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight text-[var(--accent-black)]" style={{fontFamily: 'Inter, sans-serif'}}>CODA</h1>
          <p className="text-[var(--accent-lightgray)] font-light">Create your account</p>
        </div>
        <form onSubmit={handleSignup} className="space-y-5">
          {error && (
            <div className="p-3 bg-[var(--error)]/10 border border-[var(--error)] rounded text-sm text-[var(--error)]">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm mb-2 text-[var(--accent-gray)]">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input" required disabled={loading} autoFocus />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[var(--accent-gray)]">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input" required minLength={6} disabled={loading} />
            <p className="text-xs text-[var(--accent-lightgray)] mt-1">Minimum 6 characters</p>
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className="text-center mt-6 text-[var(--accent-gray)]">
          Already have an account?{' '}
          <Link href="/login" className="text-[var(--accent-black)] hover:underline font-medium">Login</Link>
        </p>
      </div>
    </main>
  )
}
