# Setup Guide (Windows PowerShell)

1. Install Node.js LTS and MongoDB Community Server (or create a MongoDB Atlas free cluster).
2. Get a Gemini API key at https://aistudio.google.com/apikey
3. Backend:
```powershell
cd SthreeCare\backend
npm install
Copy-Item .env.example .env
notepad .env        # set JWT_SECRET, MONGODB_URI, GEMINI_API_KEY
npm start
```
4. Frontend (second PowerShell window):
```powershell
cd SthreeCare\frontend
npm install
npm run dev
```
5. Open http://localhost:5173, register, and try the tracker, chat and voice pages.
6. PWA check: `npm run build` then `npm run preview` and open http://localhost:4173.

## Deploying
- Serve the `frontend/dist` folder over HTTPS (Netlify, Vercel, Cloudflare Pages, or any static host) and route `/api/*` to the backend (reverse proxy), or set `VITE_API_URL` at build time and `CLIENT_ORIGIN` on the backend.
- Host the backend on any Node host; use MongoDB Atlas. Set `NODE_ENV=production` and strong secrets.
