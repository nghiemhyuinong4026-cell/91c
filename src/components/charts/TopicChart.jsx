import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { BookOpen } from 'lucide-react'

const COLORS = ['#0ea5e9', '#22c55e', '#a855f7', '#f97316', '#ef4444', '#14b8a6', '#f59e0b', '#6366f1']

function TopicChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card h-80 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <BookOpen className="w-12 h-12 mx-auto mb-2" />
          <p>暂无主题数据</p>
        </div>
      </div>
    )
  }

  const chartData = data.slice(0, 8)

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-900 mb-4">主题偏好分布</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '8px 12px'
              }}
              formatter={(value, name) => [`${value} 本`, name]}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-2">
        {chartData.map((item, idx) => (
          <div key={item.name} className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[idx % COLORS.length] }}
            />
            <span className="text-gray-600 truncate">{item.name}</span>
            <span className="text-gray-400 ml-auto">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopicChart
