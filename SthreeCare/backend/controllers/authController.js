const bcrypt = require('bcryptjs');
const User = require('../models/User');
const UserSettings = require('../models/UserSettings');
const PeriodRecord = require('../models/PeriodRecord');
const asyncHandler = require('../utils/asyncHandler');
const { signToken } = require('../utils/token');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, language } = req.body;
  if (await User.findOne({ email: email.toLowerCase() })) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }
  const hash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hash });
  const settings = await UserSettings.create({ user: user._id, language: language === 'te' ? 'te' : 'en' });
  res.status(201).json({ token: signToken(user._id), user: publicUser(user), settings });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) return res.status(401).json({ message: 'Incorrect email or password' });
  const settings = (await UserSettings.findOne({ user: user._id })) || (await UserSettings.create({ user: user._id }));
  res.json({ token: signToken(user._id), user: publicUser(user), settings });
});

exports.me = asyncHandler(async (req, res) => {
  const settings = (await UserSettings.findOne({ user: req.user._id })) || (await UserSettings.create({ user: req.user._id }));
  res.json({ user: publicUser(req.user), settings });
});

exports.deleteAccount = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  if (!(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ message: 'Incorrect password' });
  }
  await Promise.all([
    PeriodRecord.deleteMany({ user: user._id }),
    UserSettings.deleteMany({ user: user._id }),
    User.deleteOne({ _id: user._id }),
  ]);
  res.json({ message: 'Account and all data deleted' });
});
