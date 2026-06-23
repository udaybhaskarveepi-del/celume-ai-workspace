export function Avatar({ name = '', color = '#6d4aff', size = 32 }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <div
      style={{ backgroundColor: color, width: size, height: size, fontSize: size * 0.4 }}
      className="flex items-center justify-center rounded-full font-semibold text-white shrink-0"
    >
      {initials || '?'}
    </div>
  )
}
