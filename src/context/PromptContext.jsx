import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { DEFAULT_PROMPT_TEMPLATES } from '../data/promptTemplates'
import { generateId } from '../utils/id'

const PromptContext = createContext(null)

export function PromptProvider({ children }) {
  const [prompts, setPrompts] = useLocalStorage('celume.prompts', DEFAULT_PROMPT_TEMPLATES)

  const addPrompt = ({ title, category, content }) => {
    const prompt = { id: generateId('prompt'), title, category, content, isFavorite: false, usageCount: 0 }
    setPrompts((prev) => [prompt, ...prev])
    return prompt
  }

  const deletePrompt = (id) => setPrompts((prev) => prev.filter((p) => p.id !== id))

  const updatePrompt = (id, patch) =>
    setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))

  const toggleFavorite = (id) =>
    setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p)))

  const incrementUsage = (id) =>
    setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, usageCount: p.usageCount + 1 } : p)))

  const favoritePrompts = useMemo(() => prompts.filter((p) => p.isFavorite), [prompts])

  const value = {
    prompts,
    favoritePrompts,
    addPrompt,
    deletePrompt,
    updatePrompt,
    toggleFavorite,
    incrementUsage,
  }

  return <PromptContext.Provider value={value}>{children}</PromptContext.Provider>
}

export function usePrompts() {
  const ctx = useContext(PromptContext)
  if (!ctx) throw new Error('usePrompts must be used within PromptProvider')
  return ctx
}
