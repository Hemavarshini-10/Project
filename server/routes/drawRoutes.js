const router4 = require('express').Router();
const ScoreModel = require('../models/score');

router4.post('/run', async (req, res) => {
  const drawNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 45) + 1);

  const scores = await ScoreModel.find();
  let winners = [];

  scores.forEach(score => {
    if (drawNumbers.includes(score.value)) {
      winners.push(score.user);
    }
  });

  res.json({ drawNumbers, winners });
});

module.exports = router4;