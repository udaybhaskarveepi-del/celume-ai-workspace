import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { ChatPage } from '../pages/ChatPage'

const PromptsPage = lazy(() => import('../pages/PromptsPage').then((m) => ({ default: m.PromptsPage })))
const DashboardPage = lazy(() => import('../pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const SettingsPage = lazy(() => import('../pages/SettingsPage').then((m) => ({ default: m.SettingsPage })))
const ProfilePage = lazy(() => import('../pages/ProfilePage').then((m) => ({ default: m.ProfilePage })))

function PageFallback() {
  return <div className="flex h-full items-center justify-center text-sm text-slate-400">Loading...</div>
}

function lazyPage(Component) {
  return (
    <Suspense fallback={<PageFallback />}>
      <Component />
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <ChatPage /> },
      { path: 'chat/:chatId', element: <ChatPage /> },
      { path: 'prompts', element: lazyPage(PromptsPage) },
      { path: 'dashboard', element: lazyPage(DashboardPage) },
      { path: 'settings', element: lazyPage(SettingsPage) },
      { path: 'profile', element: lazyPage(ProfilePage) },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
