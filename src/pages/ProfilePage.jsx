import { useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { useChat } from '../context/ChatContext'
import { usePrompts } from '../context/PromptContext'
import { Avatar } from '../components/common/Avatar'
import { Input } from '../components/common/Input'
import { Button } from '../components/common/Button'

const COLOR_OPTIONS = ['#6d4aff', '#f97316', '#22c55e', '#ec4899', '#3b82f6', '#a855f7']

export function ProfilePage() {
  const { profile, updateProfile, pushNotification } = useSettings()
  const { chats } = useChat()
  const { prompts } = usePrompts()
  const [form, setForm] = useState(profile)
  const dirty = form.name !== profile.name || form.email !== profile.email || form.avatarColor !== profile.avatarColor

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile(form)
    pushNotification('Profile updated')
  }

  return (
    <div className="h-full overflow-y-auto px-5 py-6 md:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Profile</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          This information is stored locally in your browser.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
            <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{chats.length}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Total chats</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
            <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{prompts.length}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Saved prompts</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center gap-4">
            <Avatar name={form.name} color={form.avatarColor} size={56} />
            <div className="flex gap-1.5">
              {COLOR_OPTIONS.map((color) => (
                <button
                  type="button"
                  key={color}
                  onClick={() => setForm((f) => ({ ...f, avatarColor: color }))}
                  style={{ backgroundColor: color }}
                  className={`h-6 w-6 rounded-full transition-transform cursor-pointer ${
                    form.avatarColor === color ? 'scale-110 ring-2 ring-offset-2 ring-slate-400' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <Input
            label="Full name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />

          <div className="flex justify-end">
            <Button type="submit" disabled={!dirty}>
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
