function download(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function exportChatAsText(chat) {
  const lines = chat.messages.map(
    (m) => `[${new Date(m.timestamp).toLocaleString()}] ${m.role === 'user' ? 'You' : 'AI'}: ${m.content}`,
  )
  download(`${chat.title.replace(/\s+/g, '-')}.txt`, lines.join('\n\n'), 'text/plain')
}

export function exportChatAsJson(chat) {
  download(`${chat.title.replace(/\s+/g, '-')}.json`, JSON.stringify(chat, null, 2), 'application/json')
}
