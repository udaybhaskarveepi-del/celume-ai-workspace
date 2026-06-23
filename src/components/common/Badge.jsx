export function Badge({ children, color, className = '' }) {
  const style = color
    ? { backgroundColor: `${color}1a`, color }
    : undefined

  return (
    <span
      style={style}
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
        !color ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300' : ''
      } ${className}`}
    >
      {children}
    </span>
  )
}
