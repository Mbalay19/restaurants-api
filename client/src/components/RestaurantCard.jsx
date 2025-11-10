import React from 'react'
import './RestaurantCard.css'

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="card">
      <h1>{restaurant.name}</h1>
      <p className="cuisine">{restaurant.cuisine}</p>
      <p className="rate">⭐ {restaurant.rate}</p>
      <a 
        className="reserve-button" 
        href={`https://${restaurant.web}`} 
        target="_blank" 
        rel="noopener noreferrer"
      >
        Reservar
      </a>
    </div>
  )
}
