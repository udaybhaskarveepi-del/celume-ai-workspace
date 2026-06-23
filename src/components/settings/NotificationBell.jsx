import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, X } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext'
import { formatTime } from '../../utils/formatDate'

export function NotificationBell() {
  const { notifications, dismissNotification, clearNotifications } = useSettings()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
      >
        <Bell size={16} />
        {notifications.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            {notifications.length > 9 ? '9+' : notifications.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.12 }}
              className="absolute left-0 top-9 z-40 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Notifications</span>
                {notifications.length > 0 && (
                  <button
                    onClick={clearNotifications}
                    className="text-[11px] text-brand-600 hover:underline cursor-pointer dark:text-brand-400"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto scrollbar-thin">
                {notifications.length === 0 ? (
                  <p className="px-2 py-4 text-center text-xs text-slate-400">You're all caught up.</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start justify-between gap-2 rounded-lg px-2 py-2 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <div>
                        <p className="text-slate-700 dark:text-slate-200">{n.message}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{formatTime(n.timestamp)}</p>
                      </div>
                      <button
                        onClick={() => dismissNotification(n.id)}
                        className="text-slate-300 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
