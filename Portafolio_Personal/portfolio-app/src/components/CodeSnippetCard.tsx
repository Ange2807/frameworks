import { useState } from 'react'
import type { CodeSnippet } from '../types/portfolio'

const CodeSnippetCard = ({ snippet }: { snippet: CodeSnippet }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.warn('No se pudo copiar el código', error)
    }
  }

  return (
    <article className="code-snippet-card">
      <header>
        <div>
          <p className="asset-filename">{snippet.path}</p>
          <h3>{snippet.title}</h3>
          <span className="badge">{snippet.language}</span>
        </div>
        <button type="button" className="ghost-btn" onClick={handleCopy}>
          {copied ? 'Copiado ✓' : 'Copiar código'}
        </button>
      </header>
      <pre>
        <code>{snippet.content}</code>
      </pre>
    </article>
  )
}

export default CodeSnippetCard
