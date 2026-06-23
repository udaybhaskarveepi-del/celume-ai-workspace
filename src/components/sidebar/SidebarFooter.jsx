import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext'
import { useTheme } from '../../context/ThemeContext'
import { Avatar } from '../common/Avatar'

export function SidebarFooter() {
  const { profile } = useSettings()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex items-center gap-2 border-t border-slate-200 px-2 py-3 dark:border-slate-800">
      <Link
        to="/profile"
        className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        <Avatar name={profile.name} color={profile.avatarColor} size={30} />
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
            {profile.name}
          </p>
          <p className="truncate text-[11px] text-slate-400">{profile.email}</p>
        </div>
      </Link>
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  )
}
