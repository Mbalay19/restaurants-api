import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import Finder from './components/Finder'
import RestaurantList from './components/RestaurantList'
import './App.css'

export default function App() {
  const [restaurants, setRestaurants] = useState([])
  const [filteredRestaurants, setFilteredRestaurants] = useState([])
  
  useEffect(() => {
    fetch('http://localhost:1111/restaurants')
      .then(res => res.json())
      .then(data => {
        setRestaurants(data)
        setFilteredRestaurants(data) // Inicialmente mostrar todos
      })
      .catch(err => console.error(err))
  }, [])

  const handleDelete = (id) => {
    fetch(`http://localhost:1111/restaurants/${id}`, { method: 'DELETE' })
      .then(res => {
        if (res.ok) {
          const updated = restaurants.filter(r => r.id !== id)
          setRestaurants(updated)
          setFilteredRestaurants(updated)
        }
      })
  }

  // Función de búsqueda que pasarás al componente Finder
  const handleSearch = (searchTerm) => {
    const term = searchTerm.toLowerCase().trim()
    
    if (term === '') {
      setFilteredRestaurants(restaurants)
      return
    }

    const filtered = restaurants.filter(restaurant => {
      // Ajusta estos campos según la estructura de tu JSON
      return (
        restaurant.name?.toLowerCase().includes(term) ||
        restaurant.description?.toLowerCase().includes(term) ||
        restaurant.cuisine?.toLowerCase().includes(term) ||
        restaurant.address?.toLowerCase().includes(term)
      )
    })

    setFilteredRestaurants(filtered)
  }

  return (
    <div className="App">
      <Hero />
      <Finder onSearch={handleSearch} /> 
      <RestaurantList restaurants={filteredRestaurants} onDelete={handleDelete} />
    </div>
  )
}
