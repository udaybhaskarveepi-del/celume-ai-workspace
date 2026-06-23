import { NavLink } from 'react-router-dom'
import { MessageSquare, Bookmark, BarChart3, Settings } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Chat', icon: MessageSquare, end: true },
  { to: '/prompts', label: 'Prompts', icon: Bookmark },
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function NavRail() {
  return (
    <nav className="flex items-center gap-1 px-1">
      {LINKS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          title={label}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-[11px] font-medium transition-colors ${
              isActive
                ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'
                : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`
          }
        >
          <Icon size={17} strokeWidth={1.8} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
