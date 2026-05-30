import { Download, Camera, FileJson, FileSpreadsheet } from 'lucide-react'
import { exportToCSV, exportToJSON } from '../utils/csvParser'

function ExportPanel({ data, onScreenshot }) {
  const handleExportCSV = () => {
    const exportData = data.map(record => {
      const { _borrowDate, _returnDate, _borrowMonth, _readingDays, ...rest } = record
      return {
        ...rest,
        阅读天数: _readingDays || '未归还'
      }
    })
    exportToCSV(exportData, `借阅记录_${new Date().toLocaleDateString()}.csv`)
  }

  const handleExportJSON = () => {
    exportToJSON(data, `借阅记录_${new Date().toLocaleDateString()}.json`)
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Download className="w-4 h-4" />
        导出选项
      </h3>

      <div className="space-y-2">
        <button
          onClick={handleExportCSV}
          className="w-full flex items-center gap-3 px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <FileSpreadsheet className="w-4 h-4 text-green-600" />
          导出 CSV
        </button>

        <button
          onClick={handleExportJSON}
          className="w-full flex items-center gap-3 px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <FileJson className="w-4 h-4 text-blue-600" />
          导出 JSON
        </button>

        <button
          onClick={onScreenshot}
          className="w-full flex items-center gap-3 px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Camera className="w-4 h-4 text-purple-600" />
          截图保存
        </button>
      </div>
    </div>
  )
}

export default ExportPanel
