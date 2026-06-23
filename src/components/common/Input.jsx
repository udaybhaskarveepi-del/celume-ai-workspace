export function Input({ label, className = '', ...props }) {
  return (
    <label className="flex flex-col gap-1.5 text-left">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <input
        className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${className}`}
        {...props}
      />
    </label>
  )
}

export function Textarea({ label, className = '', ...props }) {
  return (
    <label className="flex flex-col gap-1.5 text-left">
      {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <textarea
        className={`w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${className}`}
        {...props}
      />
    </label>
  )
}
