import { useParams } from 'react-router-dom'
import { MessagesSquare } from 'lucide-react'
import { useChat } from '../context/ChatContext'
import { ChatWindow } from '../components/chat/ChatWindow'
import { WelcomeScreen } from '../components/chat/WelcomeScreen'
import { EmptyState } from '../components/common/EmptyState'

export function ChatPage() {
  const { chatId } = useParams()
  const { chats } = useChat()

  if (!chatId) return <WelcomeScreen />

  const chat = chats.find((c) => c.id === chatId)

  if (!chat) {
    return (
      <EmptyState
        icon={MessagesSquare}
        title="Chat not found"
        description="This conversation may have been deleted. Start a new one from the sidebar."
      />
    )
  }

  return <ChatWindow chat={chat} />
}
