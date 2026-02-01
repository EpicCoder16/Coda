export default function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <div className="code-block">
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
