# Integración con el frontend (`frontend/`)

Este backend vive en su propia carpeta para no modificar ni reemplazar el proyecto React/Three.js existente.

## 1. Ejecutar ambos proyectos

- Frontend actual: `http://localhost:5173`
- Backend nuevo: `http://localhost:8787`

Configura `FRONTEND_ORIGIN=http://localhost:5173` en el `.env` del backend.

## 2. Llamada de prueba desde React

La integración futura puede encapsularse en un servicio, por ejemplo `src/services/virtualGuideApi.ts`:

```ts
export interface GuideChatResponse {
  answer: string
  spaceId: string
  source: string
  disclaimer: string
}

export async function askVirtualGuide(
  question: string,
  spaceId: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }> = [],
): Promise<GuideChatResponse> {
  const response = await fetch('http://localhost:8787/api/guide/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, spaceId, history }),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message ?? 'No se pudo consultar a la guía.')
  return data as GuideChatResponse
}
```

## 3. Cómo conectarlo a MotoMendezVR

El componente principal ya dispone de `spaceId` y cambia cuando el visitante navega entre ambientes. La integración debe enviar ese identificador al backend en cada pregunta.

Identificadores existentes en `src/data/motoMendezSpaces.ts`:

- `exterior-fachada`
- `zaguan-recepcion`
- `galeria-reliquias`
- `dormitorio-historico`
- `balcon-mirador`
- `patio-mural`
- `jardin-pozo`

No sustituyas `useGuideNarration.ts`: ese hook administra la narración de recorrido, sus subtítulos, pausa y progreso. La conversación IA es una función adicional y separada.

## 4. Audio y personaje 3D

Este backend solo genera respuestas de texto. No genera voz, audio, personaje GLB, animaciones ni sincronización labial.

Para la primera etapa:
- Mantén el reproductor/narración actual.
- Puedes usar `window.speechSynthesis` para leer una respuesta de IA, sabiendo que la voz depende del sistema operativo y navegador.
- Para sincronización labial real, el GLB debe traer morph targets/visemas y el frontend debe analizar o recibir los tiempos de los fonemas.

No actives dos narraciones a la vez: pausa la narración de sala antes de reproducir la respuesta conversacional y restáurala cuando corresponda.

## 5. Prueba manual con PowerShell

```powershell
Invoke-RestMethod http://localhost:8787/health

$body = @{
  question = '¿Qué elementos arquitectónicos puedo observar en la fachada?'
  spaceId = 'exterior-fachada'
  history = @()
} | ConvertTo-Json -Depth 5

Invoke-RestMethod -Uri http://localhost:8787/api/guide/chat -Method Post -ContentType 'application/json' -Body $body
```

Si la clave Groq aún no está configurada, `/health` responderá `aiConfigured: false` y el endpoint de conversación devolverá un mensaje de configuración pendiente.
