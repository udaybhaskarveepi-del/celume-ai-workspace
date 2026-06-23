function parseSegments(content) {
  return content.split(/```(\w*\n[\s\S]*?)```/g).map((part, i) => {
    if (i % 2 === 0) return { type: 'text', value: part }
    const [, ...rest] = part.split('\n')
    return { type: 'code', value: rest.join('\n').trimEnd() }
  })
}

export function MessageContent({ content }) {
  const segments = parseSegments(content)

  return (
    <div className="space-y-2">
      {segments.map((segment, i) =>
        segment.type === 'code' ? (
          <pre
            key={i}
            className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100 dark:bg-black/40 scrollbar-thin"
          >
            <code>{segment.value}</code>
          </pre>
        ) : (
          <div key={i} className="space-y-1">
            {segment.value
              .split('\n')
              .filter((line, idx, arr) => !(line === '' && (idx === 0 || idx === arr.length - 1)))
              .map((line, j) => (
                <p key={j} className="whitespace-pre-wrap">
                  {line}
                </p>
              ))}
          </div>
        ),
      )}
    </div>
  )
}
