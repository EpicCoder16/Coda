'use client'
import { useEffect } from 'react'
import Link from 'next/link'

const SNIPPETS = [
  'console.log("Hello, world!")',
  'for (let i=0;i<5;i++){...}',
  'def fib(n): ...',
  'let sum = arr.reduce(...)',
  'print([x for x in nums])',
  'if (x > 0) {...}',
  'const [a, b] = arr',
  'System.out.println(x);',
  'nums.map(x => x*2)',
  'let s = new Set()',
  'x = y ? 1 : 0',
  'public static void main',
  'arr.filter(fn)',
  'try { ... } catch {}',
  'return x * y',
  'class Foo { ... }',
  'lambda x: x+1',
  'import java.util.*;',
  'while (true) {...}',
  'x = [i for i in ...]'
]

function CodeExplosion() {
  useEffect(() => {
    const container = document.getElementById('code-explosion')
    if (!container) return
    container.innerHTML = ''
    const count = 20
    const angleStep = 360 / count
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div')
      el.className = 'code-particle'
      el.textContent = SNIPPETS[i % SNIPPETS.length]
      const angle = angleStep * i
      const rad = (angle * Math.PI) / 180
      const x = Math.cos(rad) * 400
      const y = Math.sin(rad) * 400
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      el.style.setProperty('--angle', `${angle}deg`)
      el.style.animationDelay = `${Math.random() * 0.3}s`
      container.appendChild(el)
    }
  }, [])
  return <div id="code-explosion" className="code-explosion" aria-hidden />
}

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-[var(--bg-primary)] px-4 overflow-hidden">
      <CodeExplosion />
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center z-10">
        <h1 className="text-[7rem] font-extrabold tracking-tight leading-none mb-2 text-[var(--accent-black)] fade-in-up fade-in-up-1" style={{letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif'}}>
          CODA
        </h1>
        <p className="text-xl text-[var(--accent-lightgray)] font-light mb-8 fade-in-up fade-in-up-2" style={{fontFamily: 'Inter, sans-serif'}}>
          Practice code reading. Level up your skills.
        </p>
        <div className="flex gap-4 mb-12 fade-in-up fade-in-up-3">
          <Link href="/signup" className="btn btn-primary text-lg px-8 py-3 shadow-md">
            Get Started
          </Link>
          <Link href="/login" className="btn btn-secondary text-lg px-8 py-3">
            Login
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-12 fade-in-up fade-in-up-3">
          <div className="card">
            <h3 className="text-lg font-bold mb-2 text-[var(--accent-black)]">Explain Mode</h3>
            <p className="text-[var(--accent-gray)]">Describe what the code does in your own words</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-bold mb-2 text-[var(--accent-black)]">Predict Mode</h3>
            <p className="text-[var(--accent-gray)]">Predict the exact output of the code</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-bold mb-2 text-[var(--accent-black)]">Multi-Language</h3>
            <p className="text-[var(--accent-gray)]">Python, JavaScript, Java, C++ and more</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="pill">Python</span>
              <span className="pill">JavaScript</span>
              <span className="pill">Java</span>
              <span className="pill">C++</span>
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-bold mb-2 text-[var(--accent-black)]">AI Feedback</h3>
            <p className="text-[var(--accent-gray)]">Get instant, actionable feedback on every attempt</p>
          </div>
        </div>
      </div>
    </main>
  )
}
