import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const language = searchParams.get('language') || 'python'
  const difficulty = searchParams.get('difficulty') || 'easy'
  const mode = searchParams.get('mode') || 'explain'

  const supabase = await createClient()

  // Build query based on mode
  let query = supabase
    .from('snippets')
    .select('*')
    .eq('language', language)
    .eq('difficulty', difficulty)

  // Filter by mode - snippets can support both modes or a specific mode
  if (mode === 'explain' || mode === 'predict') {
    query = query.or(`mode.eq.${mode},mode.eq.both`)
  }

  const { data: snippets, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  if (!snippets || snippets.length === 0) {
    return NextResponse.json(
      { error: 'No snippets found for these criteria' },
      { status: 404 }
    )
  }

  // Select random snippet
  const randomSnippet = snippets[Math.floor(Math.random() * snippets.length)]

  // Set the actual mode for this attempt (if snippet supports both)
  randomSnippet.mode = mode

  return NextResponse.json(randomSnippet)
}
