import { useState, useRef, useCallback } from 'react'
import { Upload, FileText, Check, AlertCircle, Database } from 'lucide-react'
import { parseCSV } from '../utils/csvParser'
import FieldMapping from './FieldMapping'

const REQUIRED_FIELDS = ['studentId', 'bookTitle', 'borrowDate']
const OPTIONAL_FIELDS = ['studentName', 'author', 'topic', 'returnDate']

function ImportPage({ onImport, onLoadSample }) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [parsedData, setParsedData] = useState(null)
  const [error, setError] = useState(null)
  const [step, setStep] = useState('upload')
  const inputRef = useRef(null)

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = async (file) => {
    if (!file.name.endsWith('.csv')) {
      setError('请上传 CSV 格式的文件')
      return
    }
    
    setFile(file)
    setError(null)
    
    try {
      const result = await parseCSV(file)
      if (result.data.length === 0) {
        setError('文件为空或格式不正确')
        return
      }
      setParsedData(result)
      setStep('mapping')
    } catch (err) {
      setError('解析文件失败: ' + err.message)
    }
  }

  const handleMappingComplete = (mapping) => {
    onImport(parsedData.data, mapping)
  }

  const handleBack = () => {
    setStep('upload')
    setFile(null)
    setParsedData(null)
    setError(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">导入借阅记录</h2>
        <p className="text-gray-600">上传 CSV 文件或加载示例数据开始分析</p>
      </div>

      {step === 'upload' ? (
        <div className="space-y-6">
          <div
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              dragActive
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              onChange={handleChange}
              className="hidden"
            />
            
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-primary-100 rounded-full">
                <Upload className="w-8 h-8 text-primary-600" />
              </div>
              
              <div>
                <p className="text-lg font-medium text-gray-900 mb-1">
                  拖拽文件到此处，或点击上传
                </p>
                <p className="text-sm text-gray-500">支持 CSV 格式，最大 10MB</p>
              </div>
              
              <button
                onClick={() => inputRef.current?.click()}
                className="btn-primary"
              >
                选择文件
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-50 text-gray-500">或者</span>
            </div>
          </div>

          <button
            onClick={onLoadSample}
            className="w-full flex items-center justify-center gap-3 p-6 bg-white border border-gray-200 rounded-xl hover:border-primary-300 hover:shadow-md transition-all"
          >
            <Database className="w-6 h-6 text-primary-600" />
            <div className="text-left">
              <p className="font-medium text-gray-900">加载示例数据</p>
              <p className="text-sm text-gray-500">使用预设的 40 条借阅记录体验功能</p>
            </div>
          </button>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              数据格式要求
            </h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">必需字段：</p>
                <div className="flex flex-wrap gap-2">
                  {REQUIRED_FIELDS.map(field => (
                    <span
                      key={field}
                      className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">可选字段：</p>
                <div className="flex flex-wrap gap-2">
                  {OPTIONAL_FIELDS.map(field => (
                    <span
                      key={field}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">
                示例 CSV 格式：studentId,studentName,bookTitle,author,topic,borrowDate,returnDate
              </p>
            </div>
          </div>
        </div>
      ) : (
        <FieldMapping
          headers={parsedData.headers}
          previewData={parsedData.data.slice(0, 3)}
          onComplete={handleMappingComplete}
          onBack={handleBack}
        />
      )}
    </div>
  )
}

export default ImportPage
