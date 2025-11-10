export default function RestaurantItem({ restaurant, onDelete }) {
  return (
    <article className="restaurant-item">
      <h2>{restaurant.name}</h2>
      <p>{restaurant.cuisine}</p>
      <a href={`https://www.${restaurant.web}`} target="_blank" rel="noopener noreferrer">
        {restaurant.web}
      </a>
      <br/><br/>
      <button onClick={() => onDelete(restaurant.id)}>Eliminar</button>
    </article>
  )
}
