import { findPredefinedAnswer } from '../data/predefinedResponses'

const MIN_DELAY = 700
const MAX_DELAY = 1600

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Simulates a network round-trip to an AI backend. Kept behind a service
 * function (rather than called directly from components) so a real API
 * call can be swapped in later without touching UI code.
 */
export async function requestAiReply(category, userText) {
  const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY)
  await wait(delay)
  return findPredefinedAnswer(category, userText)
}
