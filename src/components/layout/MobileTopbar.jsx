import { Menu } from 'lucide-react'

export function MobileTopbar({ onOpenSidebar }) {
  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0f0f17]">
      <button
        onClick={onOpenSidebar}
        aria-label="Open menu"
        className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
      >
        <Menu size={20} />
      </button>
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
        Celume AI Workspace
      </span>
    </header>
  )
}
