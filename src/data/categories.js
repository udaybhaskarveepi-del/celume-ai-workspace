export const CATEGORIES = [
  { id: 'marketing', name: 'Marketing', icon: 'Megaphone', color: '#f97316' },
  { id: 'sales', name: 'Sales', icon: 'TrendingUp', color: '#22c55e' },
  { id: 'hr', name: 'HR', icon: 'Users', color: '#ec4899' },
  { id: 'coding', name: 'Coding', icon: 'Code2', color: '#3b82f6' },
  { id: 'business', name: 'Business', icon: 'Briefcase', color: '#a855f7' },
  { id: 'general', name: 'General', icon: 'Sparkles', color: '#6d4aff' },
]

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}
