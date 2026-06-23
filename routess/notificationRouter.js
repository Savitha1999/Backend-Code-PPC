// routes/notificationRouter.js
const express = require('express');
const NotificationUser = require('../Notification/NotificationDetailModel');
const UserToken = require('../RealNotification/UserToken');
const admin = require('../firebaseAdmin');
const router = express.Router();

router.post('/notifications', async (req, res) => {
  try {
    const { recipientPhoneNumber, senderPhoneNumber, userPhoneNumber, ppcId, message, type } = req.body;

    // 1) save to MongoDB
    const notif = await NotificationUser.create({
      recipientPhoneNumber, senderPhoneNumber, userPhoneNumber, ppcId, message, type
    });

    // 2) get FCM token
    const tokenDoc = await UserToken.findOne({ phoneNumber: recipientPhoneNumber });
    if (tokenDoc?.fcmToken) {
      const payload = {
        token: tokenDoc.fcmToken,
        notification: { title: "Pondy Property", body: message },
        data: { type: type || 'general', ppcId: ppcId || '' }
      };

      try {
        await admin.messaging().send(payload);
      } catch (err) {
        console.error('FCM send error:', err);
        // optionally: if err.code indicates invalid token, delete tokenDoc
      }
    }

    return res.status(201).json({ success: true, notification: notif });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
