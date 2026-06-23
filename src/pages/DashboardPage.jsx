import { useMemo } from 'react'
import { MessageSquare, Bookmark, Star, Hash } from 'lucide-react'
import { useChat } from '../context/ChatContext'
import { usePrompts } from '../context/PromptContext'
import {
  getCategoryUsage,
  getPromptFrequency,
  getTotalChats,
  getTotalMessages,
  getWeeklyActivity,
} from '../services/analyticsService'
import { StatCard } from '../components/dashboard/StatCard'
import { WeeklyActivityChart } from '../components/dashboard/WeeklyActivityChart'
import { CategoryUsageChart } from '../components/dashboard/CategoryUsageChart'
import { PromptFrequencyChart } from '../components/dashboard/PromptFrequencyChart'

export function DashboardPage() {
  const { chats } = useChat()
  const { prompts, favoritePrompts } = usePrompts()

  const totalChats = useMemo(() => getTotalChats(chats), [chats])
  const totalMessages = useMemo(() => getTotalMessages(chats), [chats])
  const categoryUsage = useMemo(() => getCategoryUsage(chats), [chats])
  const promptFrequency = useMemo(() => getPromptFrequency(prompts), [prompts])
  const weeklyActivity = useMemo(() => getWeeklyActivity(chats), [chats])

  return (
    <div className="h-full overflow-y-auto px-5 py-6 md:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Analytics</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          A quick look at how the workspace is being used.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard icon={MessageSquare} label="Total chats" value={totalChats} accent="#6d4aff" />
          <StatCard icon={Hash} label="Total messages" value={totalMessages} accent="#22c55e" />
          <StatCard icon={Bookmark} label="Saved prompts" value={prompts.length} accent="#3b82f6" />
          <StatCard icon={Star} label="Favorites" value={favoritePrompts.length} accent="#f59e0b" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <WeeklyActivityChart data={weeklyActivity} />
          <CategoryUsageChart data={categoryUsage} />
          <div className="lg:col-span-2">
            <PromptFrequencyChart data={promptFrequency} />
          </div>
        </div>
      </div>
    </div>
  )
}
