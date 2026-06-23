import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Plus, BookOpen } from 'lucide-react'
import { usePrompts } from '../context/PromptContext'
import { useChat } from '../context/ChatContext'
import { CATEGORIES } from '../data/categories'
import { PromptCard } from '../components/prompts/PromptCard'
import { FavoritesStrip } from '../components/prompts/FavoritesStrip'
import { PromptFormModal } from '../components/prompts/PromptFormModal'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'

export function PromptsPage() {
  const { prompts, favoritePrompts, addPrompt, updatePrompt, deletePrompt, toggleFavorite, incrementUsage } =
    usePrompts()
  const { createChat, sendMessage } = useChat()
  const navigate = useNavigate()

  const [categoryFilter, setCategoryFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState(null)
  const [formKey, setFormKey] = useState(0)

  const filtered = useMemo(
    () => prompts.filter((p) => categoryFilter === 'all' || p.category === categoryFilter),
    [prompts, categoryFilter],
  )

  const handleUse = async (prompt) => {
    incrementUsage(prompt.id)
    const chatId = createChat(prompt.category)
    navigate(`/chat/${chatId}`)
    await sendMessage(chatId, prompt.content, prompt.category)
  }

  const handleEdit = (prompt) => {
    setEditingPrompt(prompt)
    setFormKey((k) => k + 1)
    setModalOpen(true)
  }

  const handleSubmit = (form) => {
    if (editingPrompt) updatePrompt(editingPrompt.id, form)
    else addPrompt(form)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this prompt template?')) deletePrompt(id)
  }

  return (
    <div className="h-full overflow-y-auto px-5 py-6 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Prompt Library</h1>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Reusable templates across every category — save, favorite, and launch straight into a chat.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingPrompt(null)
              setFormKey((k) => k + 1)
              setModalOpen(true)
            }}
          >
            <Plus size={15} className="mr-1.5" />
            New prompt
          </Button>
        </div>

        <FavoritesStrip favorites={favoritePrompts} onUse={handleUse} />

        <div className="mb-4 flex flex-wrap gap-1.5">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            All ({prompts.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = prompts.filter((p) => p.category === cat.id).length
            const active = categoryFilter === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                style={
                  active
                    ? { backgroundColor: cat.color, color: 'white' }
                    : { backgroundColor: `${cat.color}1a`, color: cat.color }
                }
                className="rounded-full px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80 cursor-pointer"
              >
                {cat.name} ({count})
              </button>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No prompts in this category yet"
            description="Create a new prompt template to get started."
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filtered.map((prompt) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  onUse={handleUse}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <PromptFormModal
        key={formKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialValue={editingPrompt}
      />
    </div>
  )
}
