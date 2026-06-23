import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useChat } from '../../context/ChatContext'

export function NewChatButton() {
  const { createChat, categoryFilter } = useChat()
  const navigate = useNavigate()

  const handleClick = () => {
    const category = categoryFilter === 'all' ? 'general' : categoryFilter
    const chatId = createChat(category)
    navigate(`/chat/${chatId}`)
  }

  return (
    <button
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2.5 text-sm font-medium text-white shadow-sm shadow-brand-600/20 transition-colors hover:bg-brand-700 cursor-pointer"
    >
      <Plus size={16} />
      New chat
    </button>
  )
}
