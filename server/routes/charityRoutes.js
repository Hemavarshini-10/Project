const express = require('express');
const router = express.Router();

const Charity = require('../models/charity');
const UserModel = require('../models/user');
const authMid = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const charities = await Charity.find();
  res.json(charities);
});

router.post('/select', authMid, async (req, res) => {
  await UserModel.findByIdAndUpdate(req.user.id, {
    charity: req.body.charityId
  });
  res.json({ msg: 'Charity selected' });
});
// router.post('/subscribe', auth, async (req, res) => {
//   const { plan } = req.body;

//   await User.findByIdAndUpdate(req.user.id, {
//     subscription: "active",
//     plan: plan
//   });

//   res.json({ msg: "Subscribed successfully" });
// });

module.exports = router;