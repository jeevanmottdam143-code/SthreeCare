const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    language: { type: String, enum: ['en', 'te'], default: 'en' },
    voiceEnabled: { type: Boolean, default: true },
    defaultCycleLength: { type: Number, min: 15, max: 60, default: 28 },
  },
  { timestamps: true }
);
module.exports = mongoose.model('UserSettings', settingsSchema);
