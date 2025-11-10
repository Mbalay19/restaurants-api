import { RestaurantModel } from '../models/local-file-system/restaurants.js'
import { validateRestaurant, validatePartialRestaurant } from '../schemas/restaurants.js'

export class RestaurantController {
  static async getAll (req, res) {
    const { cuisine } = req.query
    const restaurants = await RestaurantModel.getAll({ cuisine })
    res.json(restaurants)
  }

  static async getById (req, res) {
    const { id } = req.params
    const restaurant = await RestaurantModel.getById({ id })
    if (restaurant) return res.json(restaurant)
    res.status(404).json({ message: 'Restaurant not found!' })
  }

  static async create (req, res) {
    const result = validateRestaurant(req.body)

    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }

    const newRestaurant = await RestaurantModel.create({ input: result.data })

    res.status(201).json(newRestaurant)
  }

  static async delete (req, res) {
    const { id } = req.params
    const result = await RestaurantModel.delete({ id })

    if (result === false) {
      return res.status(404).json({ message: 'Restaurant not found' })
    }
    return res.json({ message: 'Restaurant deleted' })
  }

  static async update (req, res) {
    const result = validatePartialRestaurant(req.body)

    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    const { id } = req.params

    const updatedRestaurant = await RestaurantModel.update({ id, input: result.data })

    return res.json(updatedRestaurant)
  }
}
