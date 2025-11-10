import z from 'zod'

const restaurantSchema = z.object({
  name: z.string({
    invalid_type_error: 'Restaurant name must be a string',
    required_error: 'Restaurant name is required'
  }),
  address: z.string({
    invalid_type_error: 'Restaurant address must be a string',
    required_error: 'Restaurant address is required'
  }),
  cuisine: z.string({
    invalid_type_error: 'Restaurant type of cuisine must be a string',
    required_error: 'Restaurant type of cuisine is required'
  }),
  web: z.string().url({
    message: 'Web page must be a valid URL'
  }),
  rate: z.number().min(0).max(10).default(5)
})

export function validateRestaurant (input) {
  return restaurantSchema.safeParse(input)
}

export function validatePartialRestaurant (input) {
  return restaurantSchema.partial().safeParse(input)
}
