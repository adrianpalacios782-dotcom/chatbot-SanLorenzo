# Backend inicial — Guía virtual de Huella Chapaca

Esta carpeta (`backend/`) contiene un backend independiente para añadir conversación con IA a la guía turística de Huella Chapaca. Está diseñado para convivir con el frontend React + Vite + TypeScript + Three.js de `frontend/`; no modifica ese proyecto.

## Qué incluye

- API Node.js + Express + TypeScript.
- `GET /health` para comprobar el servicio.
- `POST /api/guide/chat` para preguntas del visitante.
- Integración inicial con Groq mediante su API compatible con OpenAI.
- Modelo inicial configurable (`openai/gpt-oss-20b`).
- Base de conocimiento JSON por sala.
- Instrucciones para no inventar hechos históricos.
- Validación de entrada con Zod, CORS, Helmet y límite básico de solicitudes.
- Historial corto enviado por el navegador; no se guarda en una base de datos.

## Requisitos

- Node.js 20.11 o superior.
- npm (incluido con Node.js).
- Una clave API de Groq para activar las respuestas IA.

## Instalación en Windows

1. Abre CMD o PowerShell dentro de la carpeta `backend/` del repositorio.
3. Comprueba Node: `node -v`.
4. Instala dependencias: `npm install`.
5. Copia el archivo de configuración:

   PowerShell: `Copy-Item .env.example .env`

   CMD: `copy .env.example .env`

6. Abre `.env` con Bloc de notas y pega tu clave después de `GROQ_API_KEY=`.
7. Inicia: `npm run dev`.
8. Abre `http://localhost:8787/health`.

## Obtener la API de IA

Proveedor inicial: **Groq**.

1. Crea una cuenta en https://console.groq.com/.
2. Abre https://console.groq.com/keys.
3. Crea una API key.
4. Copia la clave en el archivo `.env`, nunca en el frontend ni en Git.
5. Deja `GROQ_MODEL=openai/gpt-oss-20b` como modelo inicial, o cámbialo por un modelo que aparezca habilitado en tu consola.

La disponibilidad de un plan gratuito, los modelos habilitados y los límites pueden variar por cuenta y cambiar con el tiempo. Revisa https://console.groq.com/docs/rate-limits y https://console.groq.com/docs/models. No se garantiza uso gratuito ilimitado ni disponibilidad continua.

## Endpoints

### GET /health

Comprueba si el backend está activo y si detecta la variable `GROQ_API_KEY`.

### POST /api/guide/chat

Ejemplo JSON:

```json
{
  "question": "¿Qué puedo observar en la fachada?",
  "spaceId": "exterior-fachada",
  "history": []
}
```

Respuesta:

```json
{
  "answer": "...",
  "spaceId": "exterior-fachada",
  "source": "groq",
  "disclaimer": "Respuesta generada con la ficha de conocimiento configurada."
}
```

## Personalizar el conocimiento

Edita `src/data/knowledge.json`. Completa cada sala únicamente con información respaldada por fuentes confiables. El archivo marca expresamente los datos pendientes de validación. Después de editar, reinicia el servidor de desarrollo.

No cargues datos personales de visitantes ni información sensible en la base de conocimiento.

## Importante: qué NO incluye este backend

- No contiene ni instala el personaje 3D GLB.
- No genera voz TTS ni audio.
- No crea animaciones faciales ni sincronización labial.
- No modifica `MotoMendezVR.tsx` ni el motor Three.js.
- No incluye base de datos, panel municipal, autenticación de administradores ni analítica.
- No está listo para producción pública sin dominio HTTPS, CORS de producción, controles de abuso, monitoreo, política de privacidad y pruebas de carga.

La integración del frontend está explicada en `docs/INTEGRACION-FRONTEND.md`. Primero verifica el backend por separado; después conecta el frontend sin tocar el sistema de narración existente.

## Comandos adicionales

- `npm run typecheck` — comprueba tipos.
- `npm run build` — compila TypeScript.
- `npm start` — ejecuta la versión compilada.
