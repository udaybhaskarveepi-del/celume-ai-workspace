import { Sparkles } from 'lucide-react'
import { NavRail } from '../sidebar/NavRail'
import { NewChatButton } from '../sidebar/NewChatButton'
import { SearchBar } from '../sidebar/SearchBar'
import { CategoryFilter } from '../sidebar/CategoryFilter'
import { ChatList } from '../sidebar/ChatList'
import { SidebarFooter } from '../sidebar/SidebarFooter'
import { NotificationBell } from '../settings/NotificationBell'

export function Sidebar({ onNavigate }) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col bg-white dark:bg-[#0f0f17] md:border-r md:border-slate-200 md:dark:border-slate-800">
      <div className="flex items-center gap-2 px-4 pt-4 pb-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Sparkles size={15} />
        </div>
        <span className="flex-1 truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
          Celume AI Workspace
        </span>
        <NotificationBell />
      </div>

      <div className="px-3 pb-3">
        <NavRail />
      </div>

      <div className="flex flex-col gap-2.5 px-3 pb-3">
        <NewChatButton />
        <SearchBar />
        <CategoryFilter />
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2">
        <ChatList onNavigate={onNavigate} />
      </div>

      <SidebarFooter />
    </aside>
  )
}
