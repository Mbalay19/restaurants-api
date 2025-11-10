import express, { json } from 'express'
import { corsMiddleware } from './middleware/cors.js'
import { restaurantRouter } from './routes/restaurants.js'

const app = express()

app.use(json())
app.use(corsMiddleware())
app.disable('x-powered-by')

app.use('/restaurants', restaurantRouter)

const PORT = process.env.PORT ?? 1111

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
