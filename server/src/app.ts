import express from 'express'
import cors from 'cors'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'server' })
  })

  app.get('/api/items', async (_req, res) => {
    // For demo purposes: return static data.
    res.json([{ id: '1', name: 'Demo Item' }])
  })

  return app
}

