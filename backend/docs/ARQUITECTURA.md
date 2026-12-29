# Arquitectura lógica

```text
Visitante
   |
   v
Frontend Huella Chapaca (React / MotoMendezVR)
   |  pregunta + spaceId + historial corto
   v
Backend Express (este ZIP)
   |-- CORS / Helmet / límite de solicitudes
   |-- Validación Zod
   |-- Contexto de sala desde knowledge.json
   |-- Prompt institucional antialucinaciones
   v
Groq API (clave privada solo en backend)
   |
   v
Respuesta JSON al frontend
   |
   +--> interfaz de chat / voz del navegador / avatar 3D (a implementar en frontend)
```

## Decisiones

- El backend no conoce Three.js: recibe un `spaceId` y responde texto.
- El frontend conserva el control de la cámara, hotspots, narración, salas y VR.
- No se guarda historial en servidor; el cliente puede enviar hasta ocho mensajes recientes.
- La base de conocimiento inicial es deliberadamente incompleta. Las fichas vacías no autorizan al modelo a inventar datos.
- La clave Groq permanece en `.env` del backend.
