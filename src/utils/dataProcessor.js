import { format, parseISO, isValid } from 'date-fns'

export const processReadingData = (data, mapping) => {
  return data.map(record => {
    const processed = { ...record }
    
    if (mapping.borrowDate && record[mapping.borrowDate]) {
      const date = new Date(record[mapping.borrowDate])
      processed._borrowDate = isValid(date) ? date : null
      processed._borrowMonth = isValid(date) ? format(date, 'yyyy-MM') : null
    }
    
    if (mapping.returnDate && record[mapping.returnDate]) {
      const date = new Date(record[mapping.returnDate])
      processed._returnDate = isValid(date) ? date : null
    }
    
    if (processed._borrowDate && processed._returnDate) {
      const diffTime = processed._returnDate - processed._borrowDate
      processed._readingDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    }
    
    return processed
  })
}

export const getTopicStats = (data, mapping) => {
  if (!mapping.topic) return []
  
  const stats = {}
  data.forEach(record => {
    const topic = record[mapping.topic]
    if (topic) {
      stats[topic] = (stats[topic] || 0) + 1
    }
  })
  
  return Object.entries(stats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export const getAuthorStats = (data, mapping) => {
  if (!mapping.author) return []
  
  const stats = {}
  data.forEach(record => {
    const author = record[mapping.author]
    if (author) {
      stats[author] = (stats[author] || 0) + 1
    }
  })
  
  return Object.entries(stats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 15)
}

export const getMonthlyTrend = (data) => {
  const stats = {}
  data.forEach(record => {
    const month = record._borrowMonth
    if (month) {
      stats[month] = (stats[month] || 0) + 1
    }
  })
  
  return Object.entries(stats)
    .map(([month, count]) => ({ month, count }))
    .sort((a, b) => a.month.localeCompare(b.month))
}

export const getReadingDurationStats = (data) => {
  const ranges = {
    '1-7天': 0,
    '8-14天': 0,
    '15-30天': 0,
    '30天以上': 0,
    '未归还': 0
  }
  
  data.forEach(record => {
    const days = record._readingDays
    if (days === undefined || days === null) {
      ranges['未归还']++
    } else if (days <= 7) {
      ranges['1-7天']++
    } else if (days <= 14) {
      ranges['8-14天']++
    } else if (days <= 30) {
      ranges['15-30天']++
    } else {
      ranges['30天以上']++
    }
  })
  
  return Object.entries(ranges)
    .map(([range, count]) => ({ range, count }))
    .filter(item => item.count > 0)
}

export const filterData = (data, filters, mapping) => {
  return data.filter(record => {
    if (filters.topic && mapping.topic) {
      if (record[mapping.topic] !== filters.topic) return false
    }
    
    if (filters.author && mapping.author) {
      if (record[mapping.author] !== filters.author) return false
    }
    
    if (filters.dateRange && record._borrowDate) {
      const [start, end] = filters.dateRange
      if (record._borrowDate < start || record._borrowDate > end) return false
    }
    
    return true
  })
}
