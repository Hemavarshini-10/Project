const Score = require('../models/score');
const auth = require('../middleware/authMiddleware');
const router2 = require('express').Router();

router2.post('/add', auth, async (req, res) => {
  const scores = await Score.find({ user: req.user.id }).sort({ date: 1 });

  if (scores.length >= 5) {
    await Score.findByIdAndDelete(scores[0]._id);
  }

  const newScore = await Score.create({
    user: req.user.id,
    value: req.body.value,
    date: new Date()
  });

  res.json(newScore);
});

router2.get('/', auth, async (req, res) => {
  const scores = await Score.find({ user: req.user.id }).sort({ date: -1 });
  res.json(scores);
});

module.exports = router2;
