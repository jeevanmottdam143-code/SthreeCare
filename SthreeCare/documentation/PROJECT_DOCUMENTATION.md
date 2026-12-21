# Project Documentation

## Architecture
React/Vite PWA (frontend) -> REST API (Express) -> MongoDB. The backend calls the Gemini REST API with a safety-focused system prompt; the API key never reaches the browser.

## Frontend structure
`pages/` Welcome, Register, Login, Home, Tracker, Chat, Learn (hygiene guide), Products, Voice, Settings, About, More. `components/` Layout, Calendar, icons/illustrations, etc. `hooks/` AppContext (auth, language, translation), useVoice (Web Speech API), usePWA (install, update, online state). `translations/` en.js and te.js. `services/api.js` fetch wrapper.

## Backend structure
`config/` env + DB, `models/`, `routes/` (validation rules), `controllers/`, `services/geminiService.js`, `middleware/` (auth, validation, rate limits, errors), `utils/`.

## Medical safety design
The system prompt forbids diagnosis and prescriptions, requires simple language, uncertainty statements, and doctor referral for red-flag symptoms (very heavy bleeding, severe pain, fainting, no period 3+ months, toxic shock signs...). Every AI reply gets a fixed educational-disclaimer footer in the chosen language, added by the server. The guide pages list red flags. This reduces risk but cannot guarantee the model's answers are always correct; the app must not be presented as medical advice. Have a clinician review the Telugu and English educational text before public release.

## Security and privacy
bcrypt (cost 12), JWT, helmet, CORS allow-list, rate limiting, express-validator, 50 KB body limit, ownership checks on all records, account deletion with password confirmation, API responses excluded from the service-worker cache (`NetworkOnly`), chat history stored only in the device's localStorage and clearable. JWT is kept in localStorage (simple, but exposed to XSS; the app renders AI text without HTML injection).

## Known limitations
- Speech recognition depends on the browser (Chrome best); Telugu recognition and Telugu voices vary by device.
- Gemini free-tier models and quotas change; the model is configurable.
- Chat history is device-local, so it does not sync between devices.
- No password reset / email verification (not required by the brief; would need an email service).
- Telugu text was written for this project and should be reviewed by a native speaker.
