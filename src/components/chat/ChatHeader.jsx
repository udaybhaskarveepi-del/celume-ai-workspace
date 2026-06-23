import { useState } from 'react'
import { Download, Pin, Trash2, FileJson } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getCategory } from '../../data/categories'
import { useChat } from '../../context/ChatContext'
import { useSettings } from '../../context/SettingsContext'
import { exportChatAsJson, exportChatAsText } from '../../services/exportService'
import { Badge } from '../common/Badge'
import { IconButton } from '../common/IconButton'

export function ChatHeader({ chat }) {
  const { renameChat, togglePin, deleteChat } = useChat()
  const { pushNotification } = useSettings()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(chat.title)
  const category = getCategory(chat.category)

  const commitTitle = () => {
    setEditing(false)
    if (title.trim() && title !== chat.title) renameChat(chat.id, title.trim())
  }

  const handleDelete = () => {
    if (window.confirm(`Delete "${chat.title}"? This cannot be undone.`)) {
      deleteChat(chat.id)
      navigate('/')
    }
  }

  const handleExport = (type) => {
    if (type === 'text') exportChatAsText(chat)
    else exportChatAsJson(chat)
    pushNotification(`Exported "${chat.title}" as ${type === 'text' ? '.txt' : '.json'}`)
  }

  return (
    <header className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
      <div className="flex min-w-0 items-center gap-2.5">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => e.key === 'Enter' && commitTitle()}
            className="min-w-0 rounded-md border border-brand-400 bg-transparent px-2 py-0.5 text-sm font-semibold text-slate-800 outline-none dark:text-slate-100"
          />
        ) : (
          <h1
            onClick={() => setEditing(true)}
            title="Click to rename"
            className="min-w-0 truncate text-sm font-semibold text-slate-800 cursor-text dark:text-slate-100"
          >
            {chat.title}
          </h1>
        )}
        <Badge color={category.color}>{category.name}</Badge>
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        <IconButton icon={Pin} label="Pin chat" active={chat.pinned} onClick={() => togglePin(chat.id)} />
        <IconButton icon={Download} label="Export as text" onClick={() => handleExport('text')} />
        <IconButton icon={FileJson} label="Export as JSON" onClick={() => handleExport('json')} />
        <IconButton icon={Trash2} label="Delete chat" onClick={handleDelete} />
      </div>
    </header>
  )
}
