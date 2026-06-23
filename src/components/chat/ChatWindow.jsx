import { useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useChat } from '../../context/ChatContext'
import { ChatHeader } from './ChatHeader'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'
import { MessageInput } from './MessageInput'
import { StarterPrompts } from './StarterPrompts'

export function ChatWindow({ chat }) {
  const { sendMessage, typingChatId } = useChat()
  const bottomRef = useRef(null)
  const isTyping = typingChatId === chat.id

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat.messages.length, isTyping])

  const handleSend = (text) => sendMessage(chat.id, text)

  return (
    <div className="flex h-full flex-col">
      <ChatHeader chat={chat} />

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {chat.messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <StarterPrompts category={chat.category} onPick={handleSend} />
          </div>
        ) : (
          <div className="flex flex-col gap-4 px-4 py-5 md:px-8">
            <AnimatePresence initial={false}>
              {chat.messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator key="typing" />}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <MessageInput onSend={handleSend} disabled={isTyping} />
    </div>
  )
}
