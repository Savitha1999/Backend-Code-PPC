// models/UserToken.js
const mongoose = require('mongoose');
const UserTokenSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  fcmToken: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('UserToken', UserTokenSchema);
