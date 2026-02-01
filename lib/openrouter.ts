export async function gradeAnswer({
  code,
  expected_answer,
  user_answer,
  mode,
}: {
  code: string
  expected_answer: string
  user_answer: string
  mode: string
}) {
  const prompt =
    mode === 'explain'
      ? `You are grading a student's explanation of what the following code does.

CODE:
${code}

EXPECTED ANSWER:
${expected_answer}

STUDENT'S ANSWER:
${user_answer}

Score the student's answer from 0-100 based on:
- Correctness: Does it accurately describe what the code does?
- Completeness: Does it cover the key functionality?
- Clarity: Is it well-explained?

Return ONLY valid JSON in this exact format:
{
  "score": <number between 0-100>,
  "feedback": "<constructive feedback string>"
}`
      : `You are grading a student's prediction of what the following code outputs.

CODE:
${code}

EXPECTED OUTPUT:
${expected_answer}

STUDENT'S PREDICTION:
${user_answer}

Score the student's answer from 0-100 based on:
- Correctness: Is the predicted output correct?
- Precision: Does it match the expected format?

Return ONLY valid JSON in this exact format:
{
  "score": <number between 0-100>,
  "feedback": "<constructive feedback string>"
}`

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b:free',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.statusText}`)
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content

    if (!content) {
      throw new Error('No content in OpenRouter response')
    }

    // Parse JSON from response, handling potential markdown code blocks
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('No JSON found in response')
    }

    const result = JSON.parse(jsonMatch[0])

    return {
      score: Math.min(100, Math.max(0, result.score)),
      feedback: result.feedback || 'No feedback provided',
    }
  } catch (error) {
    console.error('Error grading answer:', error)
    return {
      score: 0,
      feedback: 'Error grading answer. Please try again.',
    }
  }
}
