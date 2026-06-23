import { generateId } from '../utils/id'
import { findPredefinedAnswer } from './predefinedResponses'

function daysAgo(n, hour = 10) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, 0, 0, 0)
  return d.getTime()
}

function buildChat({ title, category, daysBack, exchanges }) {
  const messages = []
  exchanges.forEach(([q], i) => {
    const baseTime = daysAgo(daysBack, 9 + i)
    const answer = findPredefinedAnswer(category, q)
    messages.push({ id: generateId('msg'), role: 'user', content: q, timestamp: baseTime })
    messages.push({ id: generateId('msg'), role: 'ai', content: answer, timestamp: baseTime + 30 * 1000 })
  })
  const createdAt = messages[0]?.timestamp ?? daysAgo(daysBack)
  const updatedAt = messages[messages.length - 1]?.timestamp ?? createdAt
  return {
    id: generateId('chat'),
    title,
    category,
    pinned: false,
    createdAt,
    updatedAt,
    messages,
  }
}

export const SEED_CHATS = [
  buildChat({
    title: 'SaaS launch social posts',
    category: 'marketing',
    daysBack: 0,
    exchanges: [
      ['Give me 5 social media post ideas for a SaaS launch', null],
    ],
  }),
  buildChat({
    title: 'Cold outreach template',
    category: 'sales',
    daysBack: 1,
    exchanges: [['Write a cold outreach email template', null]],
  }),
  buildChat({
    title: 'Frontend Developer JD',
    category: 'hr',
    daysBack: 2,
    exchanges: [['Draft a job description for a Frontend Developer', null]],
  }),
  buildChat({
    title: 'Debounce in JS',
    category: 'coding',
    daysBack: 3,
    exchanges: [['Write a debounce function in JavaScript', null]],
  }),
  buildChat({
    title: 'Startup runway math',
    category: 'business',
    daysBack: 4,
    exchanges: [['How do I calculate runway for my startup?', null]],
  }),
  buildChat({
    title: 'Email open rates',
    category: 'marketing',
    daysBack: 5,
    exchanges: [['How do I improve email open rates?', null]],
  }),
]
