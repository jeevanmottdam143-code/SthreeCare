# Database Documentation (MongoDB / Mongoose)

**User** - `name` (string, <=60), `email` (unique, lowercase), `password` (bcrypt hash, `select:false`), timestamps.
**PeriodRecord** - `user` (ref User, indexed), `startDate` (required), `endDate` (optional), `flow` (light/medium/heavy), `notes` (<=500), timestamps. Index `{user:1,startDate:-1}`. Every query filters by the authenticated user's id, so users cannot read or change each other's records.
**UserSettings** - `user` (unique ref), `language` (en/te), `voiceEnabled` (bool), `defaultCycleLength` (15-60, default 28), timestamps.

Not stored: chat messages, phone numbers, addresses, dates of birth. Deleting an account removes all three documents types for that user.

Cycle estimate: average of the last up to 6 gaps between period start dates (gaps outside 15-90 days ignored); if fewer than 2 records, the user's default cycle length is used. Next period = last start + cycle length. Estimates only.
