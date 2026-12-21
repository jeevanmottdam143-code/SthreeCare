const asyncHandler = require('../utils/asyncHandler');
const { askGemini } = require('../services/geminiService');

// Conversations are NOT stored on the server. History is sent by the client per request.
exports.chat = asyncHandler(async (req, res) => {
  const { message, history, language } = req.body;
  const reply = await askGemini({ message, history, language });
  res.json({ reply });
});
