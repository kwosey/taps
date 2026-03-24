import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Chart({ history, categories }) {
  if (!history.length) return null

  return (
    <div className="chart-section">
      <h2 className="chart-title">Дни</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={history} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#999' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[0, 'auto']} />
            <Tooltip
              content={<CustomTooltip categories={categories} />}
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            />
            {categories.map(cat => (
              <Bar
                key={cat.id}
                dataKey={cat.id}
                stackId="day"
                fill={cat.color}
                radius={[0, 0, 0, 0]}
                maxBarSize={32}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, categories }) {
  if (!active || !payload?.length) return null

  const items = payload.filter(p => p.value > 0)
  if (!items.length) return null

  return (
    <div className="chart-tooltip">
      {items.map(item => {
        const cat = categories.find(c => c.id === item.dataKey)
        return (
          <div key={item.dataKey} className="chart-tooltip__item">
            <span
              className="chart-tooltip__dot"
              style={{ backgroundColor: item.color }}
            />
            <span>{cat?.name || item.dataKey}</span>
          </div>
        )
      })}
    </div>
  )
}
