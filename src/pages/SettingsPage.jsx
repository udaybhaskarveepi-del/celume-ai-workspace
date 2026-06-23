import { Link } from 'react-router-dom'
import { Moon, Sun, User, Trash2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useSettings } from '../context/SettingsContext'
import { useChat } from '../context/ChatContext'
import { Button } from '../components/common/Button'

function SettingsRow({ title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0 dark:border-slate-800">
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{title}</p>
        {description && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {children}
    </div>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-all duration-300 cursor-pointer ${
        checked
          ? 'bg-linear-to-r from-brand-500 to-blue-500 shadow-sm shadow-brand-500/30'
          : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { settings, updateSettings, pushNotification } = useSettings()
  const { chats, deleteChat } = useChat()

  const handleClearAll = () => {
    if (!window.confirm(`Delete all ${chats.length} chats? This cannot be undone.`)) return
    chats.forEach((c) => deleteChat(c.id))
    pushNotification('All chats cleared')
  }

  return (
    <div className="h-full overflow-y-auto px-5 py-6 md:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Settings</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Manage appearance, notifications, and workspace data.
        </p>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-800/60">
          <h2 className="pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Appearance</h2>
          <SettingsRow title="Theme" description="Switch between light and dark mode">
            <div className="flex gap-1.5">
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  theme === 'light' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                <Sun size={13} /> Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  theme === 'dark' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                <Moon size={13} /> Dark
              </button>
            </div>
          </SettingsRow>
          <SettingsRow title="Compact text" description="Reduce font size across the workspace">
            <Toggle
              checked={settings.fontSize === 'small'}
              onChange={(checked) => updateSettings({ fontSize: checked ? 'small' : 'medium' })}
            />
          </SettingsRow>
        </section>

        <section className="mt-4 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-800/60">
          <h2 className="pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Notifications</h2>
          <SettingsRow title="Enable notifications" description="Get notified on exports and key actions">
            <Toggle
              checked={settings.notificationsEnabled}
              onChange={(checked) => updateSettings({ notificationsEnabled: checked })}
            />
          </SettingsRow>
        </section>

        <section className="mt-4 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-800/60">
          <h2 className="pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Account</h2>
          <SettingsRow title="Profile" description="Update your name, email, and avatar color">
            <Link to="/profile">
              <Button variant="secondary" size="sm">
                <User size={14} className="mr-1.5" />
                Edit profile
              </Button>
            </Link>
          </SettingsRow>
        </section>

        <section className="mt-4 rounded-xl border border-red-200 bg-red-50/50 px-4 dark:border-red-900/40 dark:bg-red-950/20">
          <h2 className="pt-4 text-xs font-semibold uppercase tracking-wide text-red-500">Danger zone</h2>
          <SettingsRow title="Clear all chats" description="Permanently delete every conversation in this workspace">
            <Button variant="danger" size="sm" onClick={handleClearAll}>
              <Trash2 size={14} className="mr-1.5" />
              Clear chats
            </Button>
          </SettingsRow>
        </section>
      </div>
    </div>
  )
}
