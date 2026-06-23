// routes/tokenRouter.js
const express = require('express');
const UserToken = require('../RealNotification/UserToken');
const router = express.Router();

router.post('/user-tokens', async (req, res) => {
  try {
    const { phoneNumber, fcmToken } = req.body;
    if (!phoneNumber || !fcmToken) return res.status(400).json({ error: 'phoneNumber & fcmToken required' });

    await UserToken.findOneAndUpdate(
      { phoneNumber },
      { fcmToken, updatedAt: Date.now() },
      { upsert: true, new: true }
    );

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
