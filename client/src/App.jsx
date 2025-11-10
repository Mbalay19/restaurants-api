import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import RestaurantList from './components/RestaurantList'
import './App.css'

export default function App() {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    fetch('http://localhost:1111/restaurants')
      .then(res => res.json())
      .then(data => setRestaurants(data))
      .catch(err => console.error(err))
  }, [])

  const handleDelete = (id) => {
    fetch(`http://localhost:1111/restaurants/${id}`, { method: 'DELETE' })
      .then(res => {
        if (res.ok) setRestaurants(restaurants.filter(r => r.id !== id))
      })
  }

  return (
    <div className="App">
      <Hero />
      <RestaurantList restaurants={restaurants} onDelete={handleDelete} />
    </div>
  )
}
