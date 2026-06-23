import { motion } from 'framer-motion'
import { Star, Pencil, Trash2, ArrowUpRight } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { Badge } from '../common/Badge'
import { IconButton } from '../common/IconButton'

export function PromptCard({ prompt, onUse, onEdit, onDelete, onToggleFavorite }) {
  const category = getCategory(prompt.category)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-800/60"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{prompt.title}</p>
          <Badge color={category.color} className="mt-1.5">
            {category.name}
          </Badge>
        </div>
        <button
          onClick={() => onToggleFavorite(prompt.id)}
          aria-label="Toggle favorite"
          className="text-slate-300 hover:text-amber-400 cursor-pointer"
        >
          <Star size={18} fill={prompt.isFavorite ? '#fbbf24' : 'none'} stroke={prompt.isFavorite ? '#fbbf24' : 'currentColor'} />
        </button>
      </div>

      <p className="line-clamp-3 text-xs text-slate-500 dark:text-slate-400">{prompt.content}</p>

      <div className="mt-auto flex items-center justify-between pt-1">
        <span className="text-[11px] text-slate-400">Used {prompt.usageCount}x</span>
        <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <IconButton icon={Pencil} label="Edit prompt" size={14} onClick={() => onEdit(prompt)} />
          <IconButton icon={Trash2} label="Delete prompt" size={14} onClick={() => onDelete(prompt.id)} />
        </div>
      </div>

      <button
        onClick={() => onUse(prompt)}
        className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-brand-600 hover:text-white dark:bg-slate-700 dark:text-slate-200 cursor-pointer"
      >
        Use prompt
        <ArrowUpRight size={13} />
      </button>
    </motion.div>
  )
}
