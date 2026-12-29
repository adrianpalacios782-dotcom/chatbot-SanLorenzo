import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { env } from './config/env.js'
import { guideRouter } from './routes/guide.js'

const app = express()
app.disable('x-powered-by')
app.use(helmet())
app.use(cors({
  origin(origin, callback) {
    // Permite herramientas locales sin Origin (curl/Postman) y los orígenes configurados.
    if (!origin || env.frontendOrigins.includes('*') || env.frontendOrigins.includes(origin)) {
      callback(null, true)
      return
    }
    callback(new Error('CORS_ORIGIN_NOT_ALLOWED'))
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json({ limit: '32kb' }))
app.use(rateLimit({
  windowMs: env.rateLimitWindowMs,
  limit: env.rateLimitMax,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'RATE_LIMIT', message: 'Demasiadas consultas. Espera un momento y vuelve a intentarlo.' },
}))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'huella-chapaca-guide-api', aiConfigured: Boolean(env.groqApiKey) })
})
app.use('/api/guide', guideRouter)
app.use((_req, res) => res.status(404).json({ error: 'NOT_FOUND', message: 'Ruta no encontrada.' }))

app.listen(env.port, () => {
  console.log(`Huella Chapaca Guide API escuchando en http://localhost:${env.port}`)
  console.log(`Origen frontend permitido: ${env.frontendOrigins.join(', ')}`)
  console.log(`Proveedor IA: Groq (${env.groqModel}); clave configurada: ${Boolean(env.groqApiKey)}`)
})
