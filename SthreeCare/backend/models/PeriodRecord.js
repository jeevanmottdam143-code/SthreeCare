const mongoose = require('mongoose');

const periodSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    flow: { type: String, enum: ['light', 'medium', 'heavy', ''], default: '' },
    notes: { type: String, maxlength: 500, default: '' },
  },
  { timestamps: true }
);
periodSchema.index({ user: 1, startDate: -1 });
module.exports = mongoose.model('PeriodRecord', periodSchema);
