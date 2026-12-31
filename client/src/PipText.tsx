import './pipText.css'

// Keep all model and player text as text. Only the server's citation metadata creates links.
export function PipText({ text, sources }: { text: string; sources?: string[] }) {
  return (
    <span className="pip-text">
      {text
        .split(/(```[\s\S]*?(?:```|$)|`[^`\n]+`|(?<![\w*])\*\*(?!\s)[^*\n]+(?<!\s)\*\*(?![\w*]))/)
        .map((part, i) => {
          if (i % 2 === 0) return part
          if (part.startsWith('```'))
            return (
              <code key={i} className="pip-code">
                {part
                  .slice(3)
                  .replace(/^[\w.+#-]*\r?\n/, '')
                  .replace(/\s*```$/, '')}
              </code>
            )
          if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
          return <b key={i}>{part.slice(2, -2)}</b>
        })}
      {sources?.map((url) => {
        if (!URL.canParse(url)) return null
        const source = new URL(url)
        if (source.protocol !== 'https:' || source.username || source.password) return null
        return (
          <a key={url} href={source.href} target="_blank" rel="noopener noreferrer" title={source.href}>
            {source.hostname.replace(/^www\./, '')} ↗
          </a>
        )
      })}
    </span>
  )
}
