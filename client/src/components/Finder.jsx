import { useState } from 'react'

export default function Finder({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value) // Llamar a la función de búsqueda del padre
  }

  return (
    <div className="finder">
      <input
        type="text"
        placeholder="Buscar restaurante..."
        value={searchTerm}
        onChange={handleChange}
      />
    </div>
  )
}
