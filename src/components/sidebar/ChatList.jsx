import { MessageSquareOff } from 'lucide-react'
import { useChat } from '../../context/ChatContext'
import { ChatListItem } from './ChatListItem'
import { EmptyState } from '../common/EmptyState'

export function ChatList({ onNavigate }) {
  const { filteredChats } = useChat()

  const pinned = filteredChats.filter((c) => c.pinned)
  const others = filteredChats.filter((c) => !c.pinned)

  if (filteredChats.length === 0) {
    return (
      <EmptyState
        icon={MessageSquareOff}
        title="No chats found"
        description="Try a different search term or category filter."
      />
    )
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto scrollbar-thin">
      {pinned.length > 0 && (
        <div>
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Pinned
          </p>
          <div className="flex flex-col gap-0.5">
            {pinned.map((chat) => (
              <ChatListItem key={chat.id} chat={chat} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      )}
      <div>
        {pinned.length > 0 && (
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Recent
          </p>
        )}
        <div className="flex flex-col gap-0.5">
          {others.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  )
}
