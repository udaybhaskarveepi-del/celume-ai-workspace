import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useTheme } from '../../context/ThemeContext'

export function PromptFrequencyChart({ data }) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#2a2a38' : '#e2e8f0'
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/60">
      <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Most Used Prompts
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid stroke={gridColor} strokeDasharray="4 4" horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            tick={{ fontSize: 11, fill: textColor }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1e1e2b' : '#fff',
              border: 'none',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="value" fill="#6d4aff" radius={[0, 4, 4, 0]} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
