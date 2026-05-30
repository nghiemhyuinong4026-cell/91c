import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Clock } from 'lucide-react'

const COLORS = {
  '1-7天': '#22c55e',
  '8-14天': '#0ea5e9',
  '15-30天': '#a855f7',
  '30天以上': '#f97316',
  '未归还': '#ef4444'
}

function DurationChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card h-80 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <Clock className="w-12 h-12 mx-auto mb-2" />
          <p>暂无阅读周期数据</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-900 mb-4">阅读周期分布</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '8px 12px'
              }}
              formatter={(value, name, props) => [`${value} 本`, '数量']}
            />
            <Bar
              dataKey="count"
              radius={[4, 4, 0, 0]}
              fill="#8884d8"
            >
              {data.map((entry, index) => (
                <cell key={`cell-${index}`} fill={COLORS[entry.range] || '#8884d8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default DurationChart
