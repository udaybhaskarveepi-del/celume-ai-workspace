import { NavLink } from 'react-router-dom'
import { Pin, Trash2 } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { formatRelativeDay } from '../../utils/formatDate'
import { useChat } from '../../context/ChatContext'

export function ChatListItem({ chat, onNavigate }) {
  const { togglePin, deleteChat } = useChat()
  const category = getCategory(chat.category)
  const lastMessage = chat.messages[chat.messages.length - 1]

  const handleDelete = (e) => {
    e.stopPropagation()
    e.preventDefault()
    if (window.confirm(`Delete "${chat.title}"? This cannot be undone.`)) {
      deleteChat(chat.id)
    }
  }

  return (
    <NavLink
      to={`/chat/${chat.id}`}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group flex items-start gap-2.5 rounded-lg px-2.5 py-2.5 transition-colors ${
          isActive
            ? 'bg-brand-50 dark:bg-brand-500/10'
            : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
        }`
      }
    >
      <span
        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: category.color }}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
            {chat.title}
          </p>
          <span className="shrink-0 text-[10px] text-slate-400">
            {formatRelativeDay(chat.updatedAt)}
          </span>
        </div>
        {lastMessage && (
          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
            {lastMessage.content}
          </p>
        )}
      </div>
      <div className="hidden shrink-0 items-center gap-0.5 group-hover:flex">
        <button
          onClick={(e) => {
            e.stopPropagation()
            e.preventDefault()
            togglePin(chat.id)
          }}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Pin size={13} fill={chat.pinned ? 'currentColor' : 'none'} />
        </button>
        <button
          onClick={handleDelete}
          className="rounded-md p-1 text-slate-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-950/40 cursor-pointer"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </NavLink>
  )
}
