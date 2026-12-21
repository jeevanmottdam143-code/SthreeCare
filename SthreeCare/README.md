# SthreeCare - AI-Powered Menstrual Health & Wellness Assistant

SthreeCare is a mobile-first Progressive Web App (PWA) that helps women and girls understand menstrual health. It offers a period tracker, an AI health helper (Google Gemini), Telugu and English support (text and voice), hygiene and sanitary-product guides that work offline, and strong privacy controls.

> **Medical safety:** The AI is an educational assistant, not a doctor. It does not diagnose or prescribe, it states uncertainty, and it recommends seeing a healthcare professional for concerning symptoms. Cycle predictions are estimates, not guarantees.

## Features
- Register / login (JWT, bcrypt) and a private account
- Period tracker: start/end dates, flow, notes, calendar, history, edit/delete, average cycle length, estimated next period
- AI chatbot (Gemini, via backend only): Telugu/English, typing indicator, suggested questions, error handling, clear chat
- Voice assistant: speech recognition (`te-IN`, `en-IN`), AI answer, text-to-speech, stop button, language switch, typing fallback
- Menstrual hygiene guide (pads, cloth pads, cups, personal hygiene, myths and facts) and sanitary products guide - bilingual, with illustrations
- PWA: manifest, service worker, offline page, install button, update prompt; API responses are never cached
- Settings and privacy: language, voice, default cycle length, clear chat, delete account and all data

## Technology stack
React 18, Vite 5, React Router 6, CSS3, vite-plugin-pwa - Node.js 18+, Express 4, Mongoose 8, MongoDB - JWT, bcryptjs, helmet, express-rate-limit, express-validator - Google Gemini REST API - Web Speech API.

## Required software (Windows)
1. Node.js 18 or newer (LTS): https://nodejs.org
2. MongoDB Community Server: https://www.mongodb.com/try/download/community (install as a service) **or** a free MongoDB Atlas cluster
3. Google Chrome (best voice support)
4. A free Gemini API key: https://aistudio.google.com/apikey

Check versions in PowerShell:
```powershell
node -v
npm -v
```

## Backend setup (PowerShell)
```powershell
cd SthreeCare\backend
npm install
Copy-Item .env.example .env
notepad .env
```
Edit `.env`:
| Variable | Meaning |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGODB_URI` | e.g. `mongodb://127.0.0.1:27017/sthreecare` or your Atlas URI |
| `JWT_SECRET` | long random string (min 32 chars). Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | token lifetime, default `7d` |
| `CLIENT_ORIGIN` | frontend URL(s), comma separated, default `http://localhost:5173` |
| `GEMINI_API_KEY` | your key (stays on the server only) |
| `GEMINI_MODEL` | default `gemini-2.5-flash`. Free-tier model availability changes - if you get errors, pick a currently available model from https://ai.google.dev/gemini-api/docs/models |

Start MongoDB (if installed as a service it is already running; check with `Get-Service MongoDB`), then:
```powershell
npm start
```
Verify: open http://localhost:5000/api/health - it should show `"db":"connected"` and `"ai":"configured"`.

## Frontend setup (PowerShell, new window)
```powershell
cd SthreeCare\frontend
npm install
npm run dev
```
Open http://localhost:5173. The dev server proxies `/api` to the backend on port 5000.

## Production build and PWA testing
The service worker is generated only in a production build:
```powershell
cd SthreeCare\frontend
npm run build
npm run preview
```
Open http://localhost:4173 (backend must be running). Service workers work on `localhost` and HTTPS only. For real deployment use HTTPS and serve `/api` from the same origin (or set `VITE_API_URL` and `CLIENT_ORIGIN`).

## PWA installation
- **Android Chrome:** open the site over HTTPS > menu (3 dots) > *Install app* (or use the Install button in Settings).
- **Desktop Chrome/Edge:** click the install icon in the address bar.
- Offline: the Hygiene Guide, Products Guide and About pages work after the first visit. Tracker data and AI chat need internet.
- Updates: when a new version is deployed, an *Update now* banner appears.

## Voice assistant setup
- Use **Chrome** (Android or desktop). Allow the microphone when asked. Speech recognition in Chrome needs an internet connection (audio is processed by the browser vendor's service).
- Telugu: recognition uses `te-IN`; it may not work on every device. If it fails, type in Telugu or switch to English voice.
- Telugu speech output needs a Telugu text-to-speech voice. On Android: Settings > System > Languages > Text-to-speech > Google Text-to-speech > install Telugu voice data. If missing, the app tells you and still shows the text.
- Firefox does not support speech recognition; the typing fallback is shown.

## Running tests
```powershell
cd SthreeCare\backend
npm test
```
Unit/validation tests run without a database. The database-backed API flow tests run if MongoDB is reachable: set `$env:MONGODB_URI_TEST="mongodb://127.0.0.1:27017/sthreecare_test"` first (the test database is written to - use a throwaway one), or allow `mongodb-memory-server` to download its binary.

## Troubleshooting
| Problem | Fix |
|---|---|
| `Startup failed: JWT_SECRET missing` | Create `backend/.env` from `.env.example` and set `JWT_SECRET` |
| `MongoServerSelectionError` | MongoDB isn't running (`Get-Service MongoDB`, `Start-Service MongoDB`) or `MONGODB_URI` is wrong; for Atlas allow your IP |
| Chat says "AI not configured" (503) | Set `GEMINI_API_KEY` in `backend/.env` and restart the backend |
| Chat says "AI busy" (429) | Free-tier limit reached; wait a minute |
| "AI service returned an error" (502) | Model name may be retired; change `GEMINI_MODEL` |
| CORS error | `CLIENT_ORIGIN` must match the frontend URL exactly |
| Port in use | Change `PORT` (and the proxy target in `frontend/vite.config.js`) |
| No install button | Needs HTTPS or localhost, a production build, and Chrome/Edge |
| Mic does nothing | Allow microphone in the browser site settings; use Chrome |
| PowerShell blocks `npm` scripts | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |

## Documentation
See the `documentation/` folder: PROJECT_DOCUMENTATION.md, API_DOCUMENTATION.md, DATABASE_DOCUMENTATION.md, SETUP_GUIDE.md, TESTING_REPORT.md.
