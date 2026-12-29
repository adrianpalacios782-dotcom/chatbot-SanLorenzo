# Huella Chapaca · Casa del Moto Méndez

Recorrido 3D/VR de la Casa del Moto Méndez (San Lorenzo, Tarija) «San Lorenzo te conquista», con asistente conversacional impulsado por Groq.

## Estructura del repositorio

```text
.
├── frontend/   # App React 19 + Vite 8 + TypeScript + Three.js (recorrido 3D/VR)
│   ├── public/ # Modelos 3D, narraciones MP3 y fotografías WebP
│   └── src/    # Interfaz, motor 3D y datos de los ambientes
└── backend/    # API Express + TypeScript para el chat de la guía virtual
    ├── docs/   # Arquitectura e integración con el frontend
    └── src/    # Servidor, rutas, servicios y base de conocimiento
```

Ambos proyectos son independientes y tienen su propio `package.json`, `.gitignore` y `.env.example`.

## Clonar el repositorio

Los modelos `.glb` y los audios `.mp3` se guardan con **Git LFS**:

```bash
git lfs install
git clone <URL-del-repositorio>
git lfs pull
```

Si ya clonaste sin LFS, ejecuta `git lfs pull` dentro del repositorio para descargar los archivos pesados.

## Puesta en marcha local

Requisitos: Node.js >= 20.11 y npm.

### 1. Backend (puerto 8787)

```bash
cd backend
npm install
Copy-Item .env.example .env   # PowerShell
# Edita .env y pega tu clave en GROQ_API_KEY
npm run dev
```

Comprueba `http://localhost:8787/health` (debe devolver `aiConfigured: true` cuando la clave esté configurada).

### 2. Frontend (puerto 5173)

```bash
cd frontend
npm install
Copy-Item .env.example .env   # opcional
npm run dev
```

En Windows también están los scripts `instalar-dependencias.bat`, `iniciar-dev.bat` y `compilar-build.bat` dentro de `frontend/`.

## Configuración

| Proyecto | Variable | Uso |
| --- | --- | --- |
| `backend` | `PORT` | Puerto de la API (por defecto `8787`) |
| `backend` | `FRONTEND_ORIGIN` | Orígenes permitidos por CORS, separados por comas |
| `backend` | `GROQ_API_KEY` | Clave privada de Groq; **solo en el backend, nunca en Git** |
| `backend` | `GROQ_MODEL` | Modelo de Groq (`openai/gpt-oss-20b` por defecto) |
| `frontend` | `VITE_GUIDE_API_URL` | URL del backend (por defecto `http://localhost:8787`) |

Toda variable `VITE_*` se incrusta en el bundle del navegador: no pongas claves privadas ahí.

## Comandos útiles

- Backend: `npm run dev`, `npm run typecheck`, `npm run build`, `npm start`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

La documentación técnica del backend está en `backend/docs/ARQUITECTURA.md` y `backend/docs/INTEGRACION-FRONTEND.md`; las convenciones del motor 3D están en `frontend/AGENTS.md`.
