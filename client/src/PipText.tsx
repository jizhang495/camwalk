import './pipText.css'

export function PipText({ text }: { text: string }) {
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
    </span>
  )
}
