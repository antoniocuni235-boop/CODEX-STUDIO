# Codex Studio

Chat separata per creare siti, app e giochi con il backend Nexus.

- Registro completo: 26 provider.
- Configurati: quelli con chiave/backend (Nexus + env dirette + gratis senza chiave). Stato OK/errore/latenza letto da Nexus `/api/health`.
- Chiavi: mai in Codex, mai nel frontend, mai in GitHub. Restano solo nelle env server Nexus.
- Generatore: calcolatrice premium, sito premium, gioco Nexus Three.js giocabile WASD/joystick/chat/compiti.
- Pacchetto gioco: Unreal Engine 5 sorgente, Blender Python, MetaHuman istruzioni, Substance materiali, Houdini Python.
- Limite vero: Unreal/MetaHuman richiedono Windows + GPU + account Epic per compilazione/personaggi; il web game è Three.js, non Unreal/GTA/film.

## Avvio
`npm start` poi apri http://localhost:3000

## Deploy Render
Servizio Node free, start `npm start`, env `NEXUS_API_BASE=https://the-intelligence-centramind.onrender.com`.
## UI originale foto padrone (v2.1)
CODEX • LIVE DEV SYNCED • WORKSPACE, tab Chat / Code / Live Preview / Run-Deploy funzionanti,
chat con Code Diff vero (righe aggiunte/rimosse), badge fix con ms misurati, Live Preview
dashboard responsive + fullscreen, composer "Chiedi a Codex..." con voce (se supportata),
chip Applica Modifiche / Preview Fullscreen / Esegui Test / Deploy.
Esegui Test chiama /api/selftest (generatori, UI, nessuna chiave frontend) + stato API Nexus.
Deploy scarica ZIP pronto per GitHub CODEX-STUDIO -> Render. Tutte le API: 26 registro, configurate quelle con chiave/backend.

## v2.2 Open-world stile GTA + persone dettagliate
Prompt "GTA/GTA 6/open world" -> Neon Harbor, gioco ORIGINALE (nessun asset/logo/mappa GTA):
citta grande Three.js PBR (ACES, ombre morbide, materiali), strade/palazzi/finestre, traffico,
pedoni dettagliati (pelle/capelli/occhi/vestiti/mani/scarpe, camminata naturale), guida F,
minimappa, missioni/soldi/polizia/salute, Nexus HQ interno con 12 agenti ai PC/monitor,
giorno/notte, mare/palme, audio WebAudio motore/ambiente, chat comandi, joystick mobile.
API: solo OK reali da test backend (Nemotron/Gemini/GitHub Models/Cohere all'ultimo test) +
Groq/Cerebras solo se env server presenti e test /models OK; errori/timeout/402 dichiarati;
generazione locale sempre attiva anche se le API cadono. Chiavi mai frontend/chat/GitHub.
Limite vero: web Three.js NON e foto vera, NON e MetaHuman/Unreal compilato; pacchetto
Unreal 5 + Blender + MetaHuman + Substance + Houdini incluso come sorgente, serve
PC Windows GPU + account Epic per qualita film/GTA.

## v2.3 Fix preview GTA + UI /26
Preview gioco mai nera: sfondo cielo chiaro su body/canvas, esposizione 1.38, luci
emisferica/ambiente/sole piu forti, giorno/notte mai buio totale, CDN Three.js con
fallback jsdelivr/unpkg e fallback 2D luminoso (citta/strada/auto) se CDN/WebGL
non caricano. buildDoc rimuove link style.css/script app.js locali prima di inline
(in iframe srcdoc davano riferimenti rotti). UI: contatore API /26 dinamico da
health.total, niente piu /18.
