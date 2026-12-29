
import { Router } from 'express'
import { z } from 'zod'
import { askGroq, type ChatMessage } from '../services/groq.js'
import { getKnowledgeRules, getRoomContext } from '../services/knowledge.js'

export const guideRouter = Router()

// Identificadores oficiales de las siete salas del recorrido 3D.
const SPACE_IDS = [
  'exterior-fachada',
  'zaguan-recepcion',
  'galeria-reliquias',
  'dormitorio-historico',
  'balcon-mirador',
  'patio-mural',
  'jardin-pozo',
] as const

const requestSchema = z.object({
  question: z.string().trim().min(2).max(1200),
  spaceId: z.enum(SPACE_IDS),
  history: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().max(1200),
    })
  ).max(8).optional().default([]),
})

guideRouter.post('/chat', async (req, res) => {
  const parsed = requestSchema.safeParse(req.body)

  if (!parsed.success) {
    const invalidRoom = parsed.error.issues.some(
      (issue) => issue.path[0] === 'spaceId'
    )

    res.status(400).json({
      error: 'INVALID_REQUEST',
      message: invalidRoom
        ? 'La sala indicada no existe. Selecciona una de las siete salas del recorrido.'
        : 'Revisa la pregunta, la sala y el historial enviado.',
    })
    return
  }

  const { question, spaceId, history } = parsed.data

  try {
    const answer = await askGroq({
      question,
      spaceId,
      history: history as ChatMessage[],
      roomContext: getRoomContext(spaceId),
      knowledgeRules: getKnowledgeRules(),
    })

    res.json({
      answer,
      spaceId,
      source: 'groq',
      disclaimer: 'Respuesta generada a partir de la ficha de conocimiento del proyecto. Su contenido puede estar pendiente de validación patrimonial.',
    })
  } catch (error) {
    const code = error instanceof Error ? error.message : 'UNKNOWN_ERROR'

    if (code === 'GROQ_API_KEY_MISSING') {
      res.status(503).json({
        error: code,
        message: 'La API todavía no está configurada. Revisa la variable GROQ_API_KEY.',
      })
      return
    }

    if (code === 'AI_RATE_LIMIT') {
      res.status(429).json({
        error: code,
        message: 'La guía alcanzó temporalmente el límite de consultas. Intenta nuevamente en un momento.',
      })
      return
    }

    console.error('[Guide API]', code)

    res.status(502).json({
      error: 'AI_UNAVAILABLE',
      message: 'La guía inteligente no está disponible en este momento. Puedes continuar explorando el recorrido y su narración.',
    })
  }
})
