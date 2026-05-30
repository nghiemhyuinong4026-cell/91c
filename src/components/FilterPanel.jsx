import { useMemo } from 'react'
import { Filter, X } from 'lucide-react'

function FilterPanel({ data, fieldMapping, filters, onChange }) {
  const topics = useMemo(() => {
    if (!fieldMapping.topic) return []
    const unique = [...new Set(data.map(d => d[fieldMapping.topic]).filter(Boolean))]
    return unique.sort()
  }, [data, fieldMapping])

  const authors = useMemo(() => {
    if (!fieldMapping.author) return []
    const unique = [...new Set(data.map(d => d[fieldMapping.author]).filter(Boolean))]
    return unique.sort()
  }, [data, fieldMapping])

  const handleChange = (key, value) => {
    onChange(prev => ({ ...prev, [key]: value || undefined }))
  }

  const handleClear = () => {
    onChange({})
  }

  const hasFilters = Object.keys(filters).length > 0

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="w-4 h-4" />
          筛选器
        </h3>
        {hasFilters && (
          <button
            onClick={handleClear}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            清除
          </button>
        )}
      </div>

      <div className="space-y-4">
        {fieldMapping.topic && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              主题分类
            </label>
            <select
              value={filters.topic || ''}
              onChange={(e) => handleChange('topic', e.target.value)}
              className="input-field text-sm"
            >
              <option value="">全部主题</option>
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>
        )}

        {fieldMapping.author && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              作者
            </label>
            <select
              value={filters.author || ''}
              onChange={(e) => handleChange('author', e.target.value)}
              className="input-field text-sm"
            >
              <option value="">全部作者</option>
              {authors.map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>
          </div>
        )}

        {fieldMapping.borrowDate && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              日期范围
            </label>
            <div className="space-y-2">
              <input
                type="date"
                onChange={(e) => {
                  const start = e.target.value ? new Date(e.target.value) : null
                  const end = filters.dateRange?.[1]
                  handleChange('dateRange', start || end ? [start, end] : undefined)
                }}
                className="input-field text-sm"
              />
              <input
                type="date"
                onChange={(e) => {
                  const start = filters.dateRange?.[0]
                  const end = e.target.value ? new Date(e.target.value) : null
                  handleChange('dateRange', start || end ? [start, end] : undefined)
                }}
                className="input-field text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {hasFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            已筛选出 {data.filter(record => {
              if (filters.topic && fieldMapping.topic) {
                if (record[fieldMapping.topic] !== filters.topic) return false
              }
              if (filters.author && fieldMapping.author) {
                if (record[fieldMapping.author] !== filters.author) return false
              }
              return true
            }).length} 条记录
          </p>
        </div>
      )}
    </div>
  )
}

export default FilterPanel
