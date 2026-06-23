import { useNavigate } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { useChat } from '../../context/ChatContext'
import { useSettings } from '../../context/SettingsContext'

export function WelcomeScreen() {
  const { createChat } = useChat()
  const { profile } = useSettings()
  const navigate = useNavigate()

  const handlePick = (categoryId) => {
    const chatId = createChat(categoryId)
    navigate(`/chat/${chatId}`)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-10">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
          Welcome back, {profile.name.split(' ')[0]}
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Pick a workspace category to start, or jump in from the sidebar.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = Icons[cat.icon] ?? Icons.Sparkles
            return (
              <button
                key={cat.id}
                onClick={() => handlePick(cat.id)}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/60 cursor-pointer"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${cat.color}1a`, color: cat.color }}
                >
                  <Icon size={18} />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {cat.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
