export function IconButton({ icon: Icon, label, active = false, className = '', size = 18, ...props }) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-md p-2 transition-colors duration-150 cursor-pointer ${
        active
          ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
      } ${className}`}
      {...props}
    >
      <Icon size={size} strokeWidth={1.8} />
    </button>
  )
}
