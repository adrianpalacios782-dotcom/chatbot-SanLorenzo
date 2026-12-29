# Narraciones · Guía Virtual

Los audios `.mp3` vigentes están en `public/audio/` (no en esta carpeta) y se
referencian desde `src/data/motoMendezSpaces.ts` en el campo `guide.audio`:

- `bienvenida-san-lorenzo.mp3`
- `Zaguán-de-los-libertadores.mp3`
- `La-sala-de-armas.mp3`
- `El-descanso-del-caudillo.mp3`
- `El-mirador-del-pueblo.mp3`
- `El-patio-de-la-memoria.mp3`
- `El-jardín-chapaco.mp3`

Si un archivo falta para una sala (`audio: ''`), la guía usa síntesis de voz
(Web Speech API) en español con los mismos subtítulos. Los subtítulos se
reparten proporcionalmente a la duración del audio según `guide.cues` en
`src/data/motoMendezSpaces.ts`; si quieres sincronía exacta, define `start`
(segundos) en cada cue.
