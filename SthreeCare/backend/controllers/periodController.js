const PeriodRecord = require('../models/PeriodRecord');
const UserSettings = require('../models/UserSettings');
const asyncHandler = require('../utils/asyncHandler');
const { computeStats } = require('../utils/cycle');

function checkDates(startDate, endDate) {
  if (endDate && new Date(endDate) < new Date(startDate)) {
    const e = new Error('End date cannot be before start date');
    e.status = 400;
    throw e;
  }
}

exports.list = asyncHandler(async (req, res) => {
  const records = await PeriodRecord.find({ user: req.user._id }).sort({ startDate: -1 });
  const settings = await UserSettings.findOne({ user: req.user._id });
  res.json({ records, stats: computeStats(records, settings?.defaultCycleLength || 28) });
});

exports.create = asyncHandler(async (req, res) => {
  const { startDate, endDate, flow, notes } = req.body;
  checkDates(startDate, endDate);
  const record = await PeriodRecord.create({ user: req.user._id, startDate, endDate: endDate || null, flow: flow || '', notes: notes || '' });
  res.status(201).json({ record });
});

exports.update = asyncHandler(async (req, res) => {
  const record = await PeriodRecord.findOne({ _id: req.params.id, user: req.user._id });
  if (!record) return res.status(404).json({ message: 'Record not found' });
  const { startDate, endDate, flow, notes } = req.body;
  const s = startDate ?? record.startDate;
  const e = endDate === undefined ? record.endDate : endDate;
  checkDates(s, e);
  record.startDate = s;
  record.endDate = e || null;
  if (flow !== undefined) record.flow = flow;
  if (notes !== undefined) record.notes = notes;
  await record.save();
  res.json({ record });
});

exports.remove = asyncHandler(async (req, res) => {
  const record = await PeriodRecord.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!record) return res.status(404).json({ message: 'Record not found' });
  res.json({ message: 'Record deleted' });
});
