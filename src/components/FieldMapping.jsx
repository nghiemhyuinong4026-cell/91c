import { useState } from 'react'
import { ArrowLeft, Check, AlertCircle } from 'lucide-react'

const FIELD_DEFINITIONS = {
  studentId: { label: '学号', required: true, description: '学生的唯一标识' },
  studentName: { label: '姓名', required: false, description: '学生姓名' },
  bookTitle: { label: '书名', required: true, description: '图书标题' },
  author: { label: '作者', required: false, description: '图书作者' },
  topic: { label: '主题', required: false, description: '图书分类或主题' },
  borrowDate: { label: '借阅日期', required: true, description: '借阅开始日期' },
  returnDate: { label: '归还日期', required: false, description: '图书归还日期' }
}

function FieldMapping({ headers, previewData, onComplete, onBack }) {
  const [mapping, setMapping] = useState(() => {
    const initial = {}
    Object.keys(FIELD_DEFINITIONS).forEach(field => {
      const matched = headers.find(h => 
        h.toLowerCase().includes(field.toLowerCase()) ||
        h.toLowerCase() === FIELD_DEFINITIONS[field].label.toLowerCase()
      )
      initial[field] = matched || ''
    })
    return initial
  })

  const [errors, setErrors] = useState([])

  const handleChange = (field, value) => {
    setMapping(prev => ({ ...prev, [field]: value }))
    setErrors([])
  }

  const handleSubmit = () => {
    const missing = Object.entries(FIELD_DEFINITIONS)
      .filter(([key, def]) => def.required && !mapping[key])
      .map(([key]) => key)
    
    if (missing.length > 0) {
      setErrors(missing)
      return
    }
    
    onComplete(mapping)
  }

  const availableHeaders = ['', ...headers]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">字段映射</h3>
          <p className="text-sm text-gray-500">将 CSV 列与系统字段对应</p>
        </div>
        <button onClick={onBack} className="btn-secondary flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>
      </div>

      {errors.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2 text-red-700 mb-2">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">请完成以下必填字段的映射：</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {errors.map(field => (
              <span key={field} className="px-2 py-1 bg-red-100 text-red-700 text-sm rounded">
                {FIELD_DEFINITIONS[field].label}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 mb-6">
        {Object.entries(FIELD_DEFINITIONS).map(([field, def]) => (
          <div
            key={field}
            className={`p-4 rounded-lg border ${
              errors.includes(field)
                ? 'border-red-300 bg-red-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900">{def.label}</span>
                  {def.required && (
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-xs rounded">
                      必填
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500">{def.description}</p>
              </div>
              
              <select
                value={mapping[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                className={`input-field w-48 ${
                  errors.includes(field) ? 'border-red-300' : ''
                }`}
              >
                <option value="">-- 选择列 --</option>
                {availableHeaders.slice(1).map(header => (
                  <option key={header} value={header}>{header}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      {previewData.length > 0 && (
        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-3">数据预览（前 3 行）</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  {headers.map(header => (
                    <th key={header} className="px-3 py-2 text-left font-medium text-gray-700">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100">
                    {headers.map(header => (
                      <td key={header} className="px-3 py-2 text-gray-600">
                        {row[header] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="btn-primary flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          确认导入
        </button>
      </div>
    </div>
  )
}

export default FieldMapping
