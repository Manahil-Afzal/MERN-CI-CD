import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { createApp } from './app'

dotenv.config()

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern'

async function main() {
  try {
    // Connect to Mongo for realistic setup.
    await mongoose.connect(MONGODB_URI)
    // eslint-disable-next-line no-console
    console.log('Mongo connected')
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Mongo connection error (continuing for demo):', err)
  }

  const app = createApp()
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${PORT}`)
  })
}

main()

