# Codex Studio

Chat separata per creare siti, app e giochi con il backend Nexus.

- Registro completo: 18 provider.
- Configurati in Nexus: 9. Stato OK/errore/latenza letto da Nexus `/api/health`.
- Chiavi: mai in Codex, mai nel frontend, mai in GitHub. Restano solo nelle env server Nexus.
- Generatore: calcolatrice premium, sito premium, gioco Nexus Three.js giocabile WASD/joystick/chat/compiti.
- Pacchetto gioco: Unreal Engine 5 sorgente, Blender Python, MetaHuman istruzioni, Substance materiali, Houdini Python.
- Limite vero: Unreal/MetaHuman richiedono Windows + GPU + account Epic per compilazione/personaggi; il web game è Three.js, non Unreal/GTA/film.

## Avvio
`npm start` poi apri http://localhost:3000

## Deploy Render
Servizio Node free, start `npm start`, env `NEXUS_API_BASE=https://the-intelligence-centramind.onrender.com`.
