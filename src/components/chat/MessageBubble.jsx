import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { formatTime } from '../../utils/formatDate'
import { useSettings } from '../../context/SettingsContext'
import { Avatar } from '../common/Avatar'
import { MessageContent } from './MessageContent'

export function MessageBubble({ message }) {
  const { profile } = useSettings()
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {isUser ? (
        <Avatar name={profile.name} color={profile.avatarColor} size={28} />
      ) : (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
          <Sparkles size={14} />
        </div>
      )}
      <div className={`flex max-w-[75%] flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? 'bg-brand-600 text-white'
              : 'bg-white text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <MessageContent content={message.content} />
        </div>
        <span className="px-1 text-[11px] text-slate-400">{formatTime(message.timestamp)}</span>
      </div>
    </motion.div>
  )
}
