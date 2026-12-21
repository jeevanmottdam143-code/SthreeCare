# API Documentation

Base URL: `/api`. JSON in/out. Protected routes need `Authorization: Bearer <token>`. Errors: `{ "message": "...", "errors": [{field,message}] }`.
Rate limits: 300 requests / 15 min per IP overall; 20 / 15 min on auth routes; 10 chat messages / minute.

| Method | Path | Auth | Body | Notes |
|---|---|---|---|---|
| GET | /health | no | | status, db, ai config |
| POST | /auth/register | no | name, email, password (8+), language? | 201 `{token,user,settings}`; 409 duplicate email |
| POST | /auth/login | no | email, password | `{token,user,settings}`; 401 wrong credentials |
| GET | /auth/me | yes | | `{user,settings}` |
| DELETE | /auth/account | yes | password | deletes user, settings, all period records |
| GET | /periods | yes | | `{records, stats}`; stats = averageCycleLength, averagePeriodLength, cycleLengthUsed, basedOnCycles, nextPeriodEstimate, disclaimer |
| POST | /periods | yes | startDate, endDate?, flow? (light/medium/heavy), notes? (<=500) | 201 `{record}`; 400 if end < start |
| PUT | /periods/:id | yes | any of the above | 404 if not yours |
| DELETE | /periods/:id | yes | | 404 if not yours |
| GET | /settings | yes | | `{settings}` |
| PUT | /settings | yes | language (en/te), voiceEnabled, defaultCycleLength (15-60) | language preference API |
| POST | /chat | yes | message (1-1000), language (en/te), history? (max 20 of {role,text}) | `{reply}`; 503 key missing, 429 AI busy, 502/504 upstream |

Chat history is held by the client; the server does not store conversations.
