import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { EmptyState } from '../common/EmptyState'
import { PieChart as PieIcon } from 'lucide-react'

export function CategoryUsageChart({ data }) {
  const { theme } = useTheme()

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/60">
      <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Category Usage</h3>
      {data.length === 0 ? (
        <EmptyState icon={PieIcon} title="No chats yet" description="Start chatting to see category usage." />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: theme === 'dark' ? '#1e1e2b' : '#fff',
                border: 'none',
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
