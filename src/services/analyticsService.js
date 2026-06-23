import { CATEGORIES } from '../data/categories'
import { startOfWeekday } from '../utils/formatDate'

export function getTotalChats(chats) {
  return chats.length
}

export function getTotalMessages(chats) {
  return chats.reduce((sum, c) => sum + c.messages.length, 0)
}

export function getCategoryUsage(chats) {
  return CATEGORIES.map((cat) => ({
    name: cat.name,
    value: chats.filter((c) => c.category === cat.id).length,
    color: cat.color,
  })).filter((entry) => entry.value > 0)
}

export function getPromptFrequency(prompts) {
  return [...prompts]
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, 6)
    .map((p) => ({ name: p.title, value: p.usageCount }))
}

export function getWeeklyActivity(chats) {
  const today = new Date()
  const buckets = []

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    buckets.push({ key: date.toDateString(), label: startOfWeekday(date.getTime()), value: 0 })
  }

  chats.forEach((chat) => {
    chat.messages.forEach((msg) => {
      const key = new Date(msg.timestamp).toDateString()
      const bucket = buckets.find((b) => b.key === key)
      if (bucket) bucket.value += 1
    })
  })

  return buckets.map(({ label, value }) => ({ name: label, value }))
}
