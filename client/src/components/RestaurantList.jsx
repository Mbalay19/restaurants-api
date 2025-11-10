// src/components/RestaurantList.jsx
import RestaurantCard from './RestaurantCard'
import './RestaurantList.css'

export default function RestaurantList({ restaurants, onDelete }) {
  if (!restaurants.length) return <p>Cargando restaurantes...</p>

  return (
    <div className="restaurant-grid">
      {restaurants.map(r => (
        <RestaurantCard key={r.id} restaurant={r} onDelete={onDelete} />
      ))}
    </div>
  )
}
