

const mongoose = require('mongoose');

const followUpBuyerSchema = new mongoose.Schema({
  ba_id: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  followupStatus: { type: String, required: true },
  followupType: { type: String, required: true },
  followupDate: { type: Date, required: true },
  adminName: { type: String, required: true },
    transferHistory: [
    {
      from: String,
      to: String,
      date: {
        type: Date,
        default: Date.now
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('FollowUpBuyer', followUpBuyerSchema);
