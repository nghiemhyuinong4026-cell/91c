import { useMemo, useRef } from 'react'
import { processReadingData, getTopicStats, getAuthorStats, getMonthlyTrend, getReadingDurationStats, filterData } from '../utils/dataProcessor'
import TopicChart from './charts/TopicChart'
import AuthorChart from './charts/AuthorChart'
import MonthlyTrendChart from './charts/MonthlyTrendChart'
import DurationChart from './charts/DurationChart'
import StatsCards from './StatsCards'
import FilterPanel from './FilterPanel'
import ExportPanel from './ExportPanel'
import html2canvas from 'html2canvas'

function Dashboard({ dataset, fieldMapping, filters, onFiltersChange }) {
  const dashboardRef = useRef(null)

  const processedData = useMemo(() => {
    return processReadingData(dataset, fieldMapping)
  }, [dataset, fieldMapping])

  const filteredData = useMemo(() => {
    return filterData(processedData, filters, fieldMapping)
  }, [processedData, filters, fieldMapping])

  const stats = useMemo(() => {
    return {
      topic: getTopicStats(filteredData, fieldMapping),
      author: getAuthorStats(filteredData, fieldMapping),
      monthly: getMonthlyTrend(filteredData),
      duration: getReadingDurationStats(filteredData)
    }
  }, [filteredData, fieldMapping])

  const handleScreenshot = async () => {
    if (dashboardRef.current) {
      const canvas = await html2canvas(dashboardRef.current, {
        backgroundColor: '#f9fafb',
        scale: 2
      })
      const link = document.createElement('a')
      link.download = `阅读兴趣图谱_${new Date().toLocaleDateString()}.png`
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0 space-y-4">
          <FilterPanel
            data={processedData}
            fieldMapping={fieldMapping}
            filters={filters}
            onChange={onFiltersChange}
          />
          <ExportPanel
            data={filteredData}
            onScreenshot={handleScreenshot}
          />
        </div>
        
        <div ref={dashboardRef} className="flex-1 space-y-6">
          <StatsCards data={filteredData} fieldMapping={fieldMapping} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TopicChart data={stats.topic} />
            <AuthorChart data={stats.author} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MonthlyTrendChart data={stats.monthly} />
            <DurationChart data={stats.duration} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
