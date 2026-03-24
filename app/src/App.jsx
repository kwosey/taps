import { useState, useEffect, useCallback } from 'react'
import TileGrid from './components/TileGrid'
import Chart from './components/Chart'
import AddCategory from './components/AddCategory'
import DeleteModal from './components/DeleteModal'
import { loadDay, saveDay, loadHistory, loadCategories, saveCategories } from './storage'
import './App.css'

const TODAY = new Date().toISOString().slice(0, 10)

const DEFAULT_CATEGORIES = [
  { id: 'work', name: 'Работа', color: '#4A90D9' },
  { id: 'friends', name: 'Друзья', color: '#E8A838' },
  { id: 'sport', name: 'Спорт', color: '#50C878' },
  { id: 'family', name: 'Семья', color: '#E85D75' },
  { id: 'rest', name: 'Отдых', color: '#9B72CF' },
  { id: 'creative', name: 'Творчество', color: '#45B7D1' },
]

export default function App() {
  const [categories, setCategories] = useState(() => {
    return loadCategories() || DEFAULT_CATEGORIES
  })

  const [dayData, setDayData] = useState(() => {
    return loadDay(TODAY) || {}
  })

  const [history, setHistory] = useState([])
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    setHistory(loadHistory(categories))
  }, [categories])

  useEffect(() => {
    saveDay(TODAY, dayData)
    setHistory(loadHistory(categories))
  }, [dayData, categories])

  useEffect(() => {
    saveCategories(categories)
  }, [categories])

  const handleTap = useCallback((id) => {
    setDayData(prev => {
      const current = prev[id] || 0
      const next = current >= 4 ? 0 : current + 1
      const updated = { ...prev }
      if (next === 0) {
        delete updated[id]
      } else {
        updated[id] = next
      }
      return updated
    })
  }, [])

  const handleAddCategory = useCallback((name) => {
    const id = name.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now()
    const hue = (categories.length * 47 + 30) % 360
    const color = `hsl(${hue}, 65%, 55%)`
    setCategories(prev => [...prev, { id, name, color }])
  }, [categories.length])

  const handleDeleteCategory = useCallback((id) => {
    setCategories(prev => prev.filter(c => c.id !== id))
    setDayData(prev => {
      const updated = { ...prev }
      delete updated[id]
      return updated
    })
    setDeleteTarget(null)
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">taps</h1>
        <p className="date">{formatDate(TODAY)}</p>
      </header>

      <TileGrid
        categories={categories}
        dayData={dayData}
        onTap={handleTap}
        onLongPress={setDeleteTarget}
      />

      <AddCategory onAdd={handleAddCategory} />

      {history.length > 1 && (
        <Chart history={history} categories={categories} />
      )}

      {deleteTarget && (
        <DeleteModal
          category={categories.find(c => c.id === deleteTarget)}
          onDelete={() => handleDeleteCategory(deleteTarget)}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
