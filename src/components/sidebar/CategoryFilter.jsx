import { CATEGORIES } from '../../data/categories'
import { useChat } from '../../context/ChatContext'

export function CategoryFilter() {
  const { categoryFilter, setCategoryFilter } = useChat()

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => setCategoryFilter('all')}
        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
          categoryFilter === 'all'
            ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        }`}
      >
        All
      </button>
      {CATEGORIES.map((cat) => {
        const active = categoryFilter === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(active ? 'all' : cat.id)}
            style={
              active
                ? { backgroundColor: cat.color, color: 'white' }
                : { backgroundColor: `${cat.color}1a`, color: cat.color }
            }
            className="rounded-full px-2.5 py-1 text-[11px] font-medium transition-opacity cursor-pointer hover:opacity-80"
          >
            {cat.name}
          </button>
        )
      })}
    </div>
  )
}
