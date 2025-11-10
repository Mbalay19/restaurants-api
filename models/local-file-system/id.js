// ./models/local-file-system/id.js
import { randomUUID } from 'crypto'
import fs from 'fs'
import { readJSON } from '../../utils.js' // ruta relativa correcta

const restaurantsPath = '../../restaurants.json' // JSON original en la raíz

const data = readJSON(restaurantsPath)

const withIds = data.map(r => ({
  id: randomUUID(),
  ...r
}))

fs.writeFileSync('./restaurantes_con_id.json', JSON.stringify(withIds, null, 2), 'utf-8')

console.log('✅ Archivo "restaurantes_con_id.json" generado con IDs únicos.')
