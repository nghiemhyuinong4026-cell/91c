import { useState, useEffect } from 'react'
import Header from './components/Header'
import ImportPage from './components/ImportPage'
import Dashboard from './components/Dashboard'
import { sampleData } from './data/sampleData'
import { storage } from './utils/storage'

function App() {
  const [currentView, setCurrentView] = useState('import')
  const [dataset, setDataset] = useState(null)
  const [fieldMapping, setFieldMapping] = useState(null)
  const [filters, setFilters] = useState({})
  const [history, setHistory] = useState([])

  useEffect(() => {
    const savedData = storage.load('readingDataset')
    const savedMapping = storage.load('fieldMapping')
    if (savedData && savedMapping) {
      setDataset(savedData)
      setFieldMapping(savedMapping)
      setCurrentView('dashboard')
    }
  }, [])

  const handleImport = (data, mapping) => {
    setHistory(prev => [...prev, { dataset, fieldMapping, filters }])
    setDataset(data)
    setFieldMapping(mapping)
    storage.save('readingDataset', data)
    storage.save('fieldMapping', mapping)
    setCurrentView('dashboard')
  }

  const handleReset = () => {
    if (confirm('确定要重置所有数据吗？此操作不可撤销。')) {
      setHistory(prev => [...prev, { dataset, fieldMapping, filters }])
      setDataset(null)
      setFieldMapping(null)
      setFilters({})
      storage.remove('readingDataset')
      storage.remove('fieldMapping')
      setCurrentView('import')
    }
  }

  const handleUndo = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1]
      setDataset(previous.dataset)
      setFieldMapping(previous.fieldMapping)
      setFilters(previous.filters)
      setHistory(prev => prev.slice(0, -1))
    }
  }

  const loadSampleData = () => {
    setHistory(prev => [...prev, { dataset, fieldMapping, filters }])
    setDataset(sampleData.records)
    setFieldMapping(sampleData.mapping)
    storage.save('readingDataset', sampleData.records)
    storage.save('fieldMapping', sampleData.mapping)
    setCurrentView('dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentView={currentView}
        onNavigate={setCurrentView}
        onReset={handleReset}
        onUndo={handleUndo}
        canUndo={history.length > 0}
        hasData={!!dataset}
      />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'import' ? (
          <ImportPage 
            onImport={handleImport}
            onLoadSample={loadSampleData}
          />
        ) : (
          <Dashboard
            dataset={dataset}
            fieldMapping={fieldMapping}
            filters={filters}
            onFiltersChange={setFilters}
          />
        )}
      </main>
    </div>
  )
}

export default App
