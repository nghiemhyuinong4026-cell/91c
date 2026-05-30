import { BookOpen, Upload, BarChart3, RotateCcw, Undo2, Download } from 'lucide-react'

function Header({ currentView, onNavigate, onReset, onUndo, canUndo, hasData }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">学生阅读兴趣图谱</h1>
              <p className="text-sm text-gray-500">数据可视化分析工具</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('import')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === 'import'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Upload className="w-4 h-4" />
              导入数据
            </button>
            
            <button
              onClick={() => onNavigate('dashboard')}
              disabled={!hasData}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100'
              } ${!hasData && 'opacity-50 cursor-not-allowed'}`}
            >
              <BarChart3 className="w-4 h-4" />
              图表面板
            </button>
            
            {hasData && (
              <>
                <div className="w-px h-6 bg-gray-300 mx-2" />
                
                <button
                  onClick={onUndo}
                  disabled={!canUndo}
                  className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="撤销"
                >
                  <Undo2 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={onReset}
                  className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="重置数据"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
