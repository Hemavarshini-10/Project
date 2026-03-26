const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware'); // ✅ IMPORTANT
const User = require('../models/user');

router.post('/subscribe', auth, async (req, res) => {
  const { plan } = req.body;

  await User.findByIdAndUpdate(req.user.id, {
    subscription: "active",
    plan: plan
  });

  res.json({ msg: "Subscribed successfully" });
});

module.exports = router;