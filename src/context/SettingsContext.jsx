import { createContext, useContext, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const SettingsContext = createContext(null)

const DEFAULT_PROFILE = {
  name: 'Alex Carter',
  email: 'alex@celume.ai',
  avatarColor: '#6d4aff',
}

const DEFAULT_SETTINGS = {
  notificationsEnabled: true,
  fontSize: 'medium',
}

export function SettingsProvider({ children }) {
  const [profile, setProfile] = useLocalStorage('celume.profile', DEFAULT_PROFILE)
  const [settings, setSettings] = useLocalStorage('celume.settings', DEFAULT_SETTINGS)
  const [notifications, setNotifications] = useState([])

  const updateProfile = (patch) => setProfile((prev) => ({ ...prev, ...patch }))
  const updateSettings = (patch) => setSettings((prev) => ({ ...prev, ...patch }))

  const pushNotification = (message) => {
    if (!settings.notificationsEnabled) return
    const notification = { id: Date.now(), message, timestamp: Date.now() }
    setNotifications((prev) => [notification, ...prev].slice(0, 20))
  }

  const dismissNotification = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id))

  const clearNotifications = () => setNotifications([])

  const value = {
    profile,
    updateProfile,
    settings,
    updateSettings,
    notifications,
    pushNotification,
    dismissNotification,
    clearNotifications,
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
