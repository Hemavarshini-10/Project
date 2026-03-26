const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  isSubscribed: { type: Boolean, default: false },

  charity: { type: mongoose.Schema.Types.ObjectId, ref: 'Charity' }, 
  subscription: {
    type: String,
    default: "inactive"
  },

  plan: {
    type: String,
    default: "none"
  }
});

module.exports = mongoose.model('User', userSchema);