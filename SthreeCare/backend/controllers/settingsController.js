const UserSettings = require('../models/UserSettings');
const asyncHandler = require('../utils/asyncHandler');

exports.get = asyncHandler(async (req, res) => {
  const settings = (await UserSettings.findOne({ user: req.user._id })) || (await UserSettings.create({ user: req.user._id }));
  res.json({ settings });
});

exports.update = asyncHandler(async (req, res) => {
  const allowed = {};
  ['language', 'voiceEnabled', 'defaultCycleLength'].forEach((k) => {
    if (req.body[k] !== undefined) allowed[k] = req.body[k];
  });
  const settings = await UserSettings.findOneAndUpdate({ user: req.user._id }, allowed, { new: true, upsert: true, runValidators: true });
  res.json({ settings });
});
