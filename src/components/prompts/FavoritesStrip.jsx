import { Star } from 'lucide-react'
import { getCategory } from '../../data/categories'

export function FavoritesStrip({ favorites, onUse }) {
  if (favorites.length === 0) return null

  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
        <Star size={12} fill="#fbbf24" stroke="#fbbf24" />
        Favorites
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {favorites.map((prompt) => {
          const category = getCategory(prompt.category)
          return (
            <button
              key={prompt.id}
              onClick={() => onUse(prompt)}
              className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs transition-colors hover:border-brand-300 dark:border-slate-800 dark:bg-slate-800/60 cursor-pointer"
            >
              <span className="font-medium text-slate-700 dark:text-slate-200">{prompt.title}</span>
              <span className="ml-2 text-[10px]" style={{ color: category.color }}>
                {category.name}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
