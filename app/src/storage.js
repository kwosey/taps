const STORAGE_PREFIX = 'taps_day_'
const CATEGORIES_KEY = 'taps_categories'

export function loadDay(date) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + date)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveDay(date, data) {
  localStorage.setItem(STORAGE_PREFIX + date, JSON.stringify(data))
}

export function loadCategories() {
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveCategories(categories) {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
}

export function loadHistory(categories, days = 14) {
  const history = []
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().slice(0, 10)
    const dayData = loadDay(dateStr)

    if (dayData && Object.keys(dayData).length > 0) {
      const entry = {
        date: dateStr,
        label: d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
      }
      for (const cat of categories) {
        entry[cat.id] = dayData[cat.id] || 0
      }
      history.push(entry)
    }
  }

  return history
}
