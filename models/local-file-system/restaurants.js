import { randomUUID } from 'node:crypto'
import { readJSON } from '../../utils.js'

const restaurants = readJSON('./restaurants.json')

export class RestaurantModel {
  static async getAll ({ cuisine }) {
    if (cuisine) {
      return restaurants.filter(
        restaurant => restaurant.cuisine.some(c => c.toLowerCase() === cuisine.toLowerCase())
      )
    }
    return restaurants
  }

  static async getById ({ id }) {
    const restaurant = restaurants.find(restaurant => restaurant.id === id)
    return restaurant
  }

  static async create ({ input }) {
    const newRestaurant = {
      id: randomUUID(),
      ...input
    }

    restaurants.push(newRestaurant)

    return newRestaurant
  }

  static async delete ({ id }) {
    const restaurantIndex = restaurants.findIndex(restaurants => restaurants.id === id)
    if (restaurantIndex === -1) return false
    restaurants.splice(restaurantIndex, 1)
    return true
  }

  static async update ({ id, input }) {
    const restaurantIndex = restaurants.findIndex(restaurant => restaurant.id === id)
    if (restaurantIndex === -1) return false

    restaurants[restaurantIndex] = {
      ...restaurants[restaurantIndex],
      ...input
    }

    return restaurants[restaurantIndex]
  }
}
