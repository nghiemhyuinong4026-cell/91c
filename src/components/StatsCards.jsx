import { BookOpen, Users, Clock, TrendingUp } from 'lucide-react'

function StatsCards({ data, fieldMapping }) {
  const stats = {
    totalRecords: data.length,
    uniqueStudents: fieldMapping.studentId
      ? new Set(data.map(d => d[fieldMapping.studentId])).size
      : 0,
    uniqueBooks: fieldMapping.bookTitle
      ? new Set(data.map(d => d[fieldMapping.bookTitle])).size
      : 0,
    avgReadingDays: data.filter(d => d._readingDays > 0).length > 0
      ? (data.filter(d => d._readingDays > 0).reduce((sum, d) => sum + d._readingDays, 0) / data.filter(d => d._readingDays > 0).length).toFixed(1)
      : 0
  }

  const cards = [
    {
      icon: BookOpen,
      label: '借阅记录',
      value: stats.totalRecords,
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      label: '学生人数',
      value: stats.uniqueStudents,
      color: 'bg-green-500'
    },
    {
      icon: TrendingUp,
      label: '图书种类',
      value: stats.uniqueBooks,
      color: 'bg-purple-500'
    },
    {
      icon: Clock,
      label: '平均阅读天数',
      value: stats.avgReadingDays,
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="card p-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 ${card.color} bg-opacity-10 rounded-lg`}>
              <card.icon className={`w-5 h-5 ${card.color.replace('bg-', 'text-')}`} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
