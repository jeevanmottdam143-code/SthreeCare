# Testing Report (honest status)

Tested in a Linux sandbox without MongoDB, without a Gemini key, and without a microphone/Android device.

| Area | Status | How |
|---|---|---|
| Frontend production build, PWA files generated (sw.js, manifest, 11 precached entries) | Tested - pass | `npm run build` |
| Backend validation, auth guards (401), 404, health | Tested - pass | `npm test` (6 tests) |
| Cycle calculation (average, next period, default fallback, outliers) | Tested - pass | `npm test` (5 unit tests) |
| Welcome -> register -> home -> add period -> calendar highlight -> chat render -> voice typing fallback; Telugu/English switch | Tested - pass in headless Chromium at 390px width, **against a mocked API** | Playwright script |
| Offline: Hygiene Guide and Products Guide load with network off after first visit; service worker active; manifest linked | Tested - pass | Playwright (Chromium) |
| Registration/login/period CRUD/ownership isolation/settings/account deletion against real MongoDB | **Written but NOT run here** (test is skipped without a database) | Run `npm test` with `MONGODB_URI_TEST` set |
| MongoDB connection | **Not tested** | needs a MongoDB instance |
| Gemini AI answers (Telugu and English quality, safety behaviour) | **Not tested** (no API key); the missing-key error path is covered by the skipped DB test | Needs a real key and clinical review |
| Voice input (te-IN / en-IN) and voice output | **Not tested** (no microphone or speech voices); code paths and fallbacks implemented | Test on Android Chrome |
| PWA install prompt, update prompt | **Not tested** on a real device | Test over HTTPS on Android |
| Responsive layout | Checked visually at 390px only | |
| Rate limiting | Implemented, not load-tested | |
