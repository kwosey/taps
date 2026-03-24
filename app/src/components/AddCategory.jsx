import { useState } from 'react'

export default function AddCategory({ onAdd }) {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed) {
      onAdd(trimmed)
      setName('')
      setIsOpen(false)
    }
  }

  if (!isOpen) {
    return (
      <div className="add-category">
        <button className="add-btn" onClick={() => setIsOpen(true)}>+</button>
      </div>
    )
  }

  return (
    <div className="add-category">
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="add-input"
          type="text"
          placeholder="Название..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          maxLength={20}
        />
        <button className="add-submit" type="submit">OK</button>
        <button className="add-cancel" type="button" onClick={() => { setIsOpen(false); setName('') }}>
          &times;
        </button>
      </form>
    </div>
  )
}
