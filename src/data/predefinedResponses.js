export const QA_BANK = {
  marketing: [
    {
      q: 'Write a tagline for a new productivity app',
      a: "Here are a few directions:\n\n1. \"Less busywork. More work that matters.\"\n2. \"Your second brain, organized.\"\n3. \"Focus, finally.\"\n\nI'd lean toward option 1 — it names the pain point (busywork) before the benefit.",
    },
    {
      q: 'Give me 5 social media post ideas for a SaaS launch',
      a: '1. Behind-the-scenes build story\n2. Customer pain-point → solution carousel\n3. Founder video explaining the "why"\n4. Side-by-side before/after workflow\n5. Limited-time launch-week offer countdown',
    },
    {
      q: 'How do I improve email open rates?',
      a: 'Three levers that move open rates the most:\n\n- Subject lines under 50 characters, framed as a question or specific benefit\n- Sending from a person\'s name, not a brand name\n- Cleaning your list every quarter — inactive subscribers tank your sender reputation',
    },
  ],
  sales: [
    {
      q: 'Write a cold outreach email template',
      a: 'Subject: Quick question about {{company}}\n\nHi {{first_name}},\n\nNoticed {{trigger_event}} — congrats. Curious how you\'re currently handling {{pain_point}}?\n\nWe\'ve helped similar teams cut that time by ~40%. Worth a 15-min call?\n\nBest,\n{{your_name}}',
    },
    {
      q: 'How do I handle a "your price is too high" objection?',
      a: 'Don\'t discount immediately — reframe to value first:\n\n"I hear you. Can I ask what you\'re comparing it to?" Then quantify the cost of the problem they\'re trying to solve. If price is still the blocker after that, offer a smaller scope or longer term instead of a discount.',
    },
    {
      q: 'Summarize the key stages of a B2B sales pipeline',
      a: 'Lead → Qualified → Discovery Call → Proposal Sent → Negotiation → Closed Won/Lost.\n\nThe stage most teams under-invest in is Discovery — that\'s where you uncover the real budget and decision process, which determines everything downstream.',
    },
  ],
  hr: [
    {
      q: 'Draft a job description for a Frontend Developer',
      a: 'Frontend Developer — Remote\n\nWe\'re looking for someone who cares about clean UI and fast, accessible interfaces. You\'ll own feature delivery across our React codebase.\n\nRequirements: 2+ years React, strong CSS fundamentals, comfort with component-driven architecture.\n\nNice to have: TypeScript, testing experience, design-system work.',
    },
    {
      q: 'How should I structure a 30-60-90 day onboarding plan?',
      a: 'Day 1-30: Learn the systems, shadow teammates, ship one small task.\nDay 31-60: Own a feature end-to-end with review support.\nDay 61-90: Operate independently, give feedback on the onboarding process itself.\n\nThe key is giving a small win in week one — it builds confidence faster than any orientation deck.',
    },
    {
      q: 'Give me tips for conducting a layoff conversation respectfully',
      a: 'Be direct in the first sentence — don\'t bury the news in small talk. Explain the business reason briefly, outline severance/support clearly, and leave space for silence. Avoid promising things you can\'t guarantee (like rehiring).',
    },
  ],
  coding: [
    {
      q: 'Explain the difference between useEffect and useLayoutEffect',
      a: '`useEffect` runs asynchronously after the browser paints — good for most side effects (fetching, subscriptions).\n\n`useLayoutEffect` runs synchronously before paint — use it only when you need to measure or mutate the DOM before the user sees a flicker (e.g. positioning a tooltip).',
    },
    {
      q: 'Write a debounce function in JavaScript',
      a: '```js\nfunction debounce(fn, delay = 300) {\n  let timer\n  return (...args) => {\n    clearTimeout(timer)\n    timer = setTimeout(() => fn(...args), delay)\n  }\n}\n```\nCalling the returned function repeatedly resets the timer, so `fn` only runs once activity stops for `delay` ms.',
    },
    {
      q: 'What is the time complexity of binary search?',
      a: 'O(log n) — each comparison eliminates half of the remaining search space. That\'s why it only works on sorted data; the halving logic depends on order.',
    },
  ],
  business: [
    {
      q: 'Explain unit economics in simple terms',
      a: 'Unit economics answers one question: does making and selling one more unit (customer, order, subscription) make or lose money once you include the direct costs to acquire and serve it?\n\nThe two numbers that matter most are CAC (cost to acquire a customer) and LTV (revenue you get back over their lifetime). A healthy business usually wants LTV at least 3x CAC.',
    },
    {
      q: 'What should go in a one-page business plan?',
      a: 'Problem, target customer, solution, revenue model, go-to-market channel, and a 12-month milestone. Keep each section to 2-3 sentences — if it doesn\'t fit, you don\'t understand it well enough yet.',
    },
    {
      q: 'How do I calculate runway for my startup?',
      a: 'Runway (months) = Current cash balance ÷ average monthly net burn.\n\nIf you have $120k in the bank and you\'re burning $15k/month after revenue, that\'s 8 months of runway — the number that should drive every hiring and spending decision.',
    },
  ],
  general: [
    {
      q: 'What can you help me with?',
      a: 'I can help draft marketing copy, sales emails, HR docs, code snippets, and business analysis — pick a category from the sidebar or just start typing below.',
    },
  ],
}

const FALLBACK_RESPONSES = [
  "That's a good question. Based on common best practices, I'd break this down into a few clear steps and validate each one before moving to the next.",
  "Here's a structured way to think about it: define the goal, list the constraints, then pick the simplest approach that satisfies both.",
  "I don't have a predefined answer for that exact prompt, but generally the right move is to start small, measure the result, and iterate.",
]

export function findPredefinedAnswer(category, userText) {
  const bank = QA_BANK[category] ?? []
  const normalized = userText.trim().toLowerCase()

  const exact = bank.find((entry) => entry.q.toLowerCase() === normalized)
  if (exact) return exact.a

  const partial = bank.find(
    (entry) =>
      normalized.includes(entry.q.toLowerCase().slice(0, 12)) ||
      entry.q.toLowerCase().includes(normalized.slice(0, 12)),
  )
  if (partial) return partial.a

  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)]
}
