import { Router } from 'express'

import { RestaurantController } from '../controllers/restaurants.js'

export const restaurantRouter = Router()

restaurantRouter.get('/', RestaurantController.getAll)
restaurantRouter.post('/', RestaurantController.create)

restaurantRouter.get('/:id', RestaurantController.getById)
restaurantRouter.delete('/:id', RestaurantController.delete)
restaurantRouter.patch('/:id', RestaurantController.update)
