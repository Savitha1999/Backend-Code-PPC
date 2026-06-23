const express = require('express');
const router = express.Router();
const FollowUp = require('../FollowUp/FollowUpModel'); // Import your model
const moment = require('moment'); // If you're using moment for easier date handling
const AddModel = require('../AddModel');
const mongoose = require('mongoose');



const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// PUT: Transfer FollowUp admin
router.put('/transfer-admin', async (req, res) => {
  try {
    const { followupId, fromAdmin, toAdmin } = req.body;

    if (!followupId || !fromAdmin || !toAdmin) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    if (!isValidObjectId(followupId)) {
      return res.status(400).json({ success: false, message: 'Invalid followupId format' });
    }

    const followup = await FollowUp.findById(followupId);

    if (!followup) {
      return res.status(404).json({ success: false, message: 'Follow-up not found' });
    }

    // Update admin and push transfer history
    followup.adminName = toAdmin;
    followup.transferHistory.push({
      from: fromAdmin,
      to: toAdmin,
      date: new Date()
    });

    await followup.save();

    res.status(200).json({ success: true, message: 'Follow-up transferred successfully', data: followup });
  } catch (error) {
    console.error("Transfer FollowUp Error:", error);
    res.status(500).json({ success: false, message: 'Server error', error });
  }
});


router.post('/followup-create', async (req, res) => {
  try {
    const {
      ppcId,
      phoneNumber,
      followupStatus,
      followupType,
      followupDate,
      adminName 
    } = req.body;

    const newFollowUp = new FollowUp({
      ppcId,
      phoneNumber,
      followupStatus,
      followupType,
      followupDate,
      adminName 
    });

    await newFollowUp.save();
    res.status(201).json({ success: true, data: newFollowUp });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});



router.get('/followup-list-today-past', async (req, res) => {
  try {
    const { ppcId, phoneNumber, dateFilter } = req.query;
    let filter = {};

    if (ppcId) filter.ppcId = ppcId;
    if (phoneNumber) filter.phoneNumber = phoneNumber;

    // Handle date-based filtering using followupDate
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    if (dateFilter === 'today') {
      filter.followupDate = { $gte: todayStart, $lte: todayEnd };
    }

    if (dateFilter === 'past') {
      filter.followupDate = { $lt: todayStart };
    }

    const followups = await FollowUp.find(filter).sort({ followupDate: -1 });
    res.status(200).json({ success: true, data: followups });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});



router.get('/followup-list', async (req, res) => {
  try {
    const { ppcId, phoneNumber } = req.query;
    let filter = {};

    if (ppcId) filter.ppcId = ppcId;
    if (phoneNumber) filter.phoneNumber = phoneNumber;

    const followups = await FollowUp.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: followups });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});



// Get all followups and related AddModel data
router.get('/followups', async (req, res) => {
  try {
    // 1. Fetch all followups
    const followups = await FollowUp.find();

    // 2. Extract all ppcIds as strings
    const ppcIds = followups.map(fu => fu.ppcId).filter(id => id != null);

    // 3. Convert ppcIds to numbers safely (only keep valid numbers)
    const validPpcIds = ppcIds
      .map(id => Number(id))
      .filter(num => !isNaN(num));

    // 4. Query AddModel for those ppcIds if any valid ids exist
    let properties = [];
    if (validPpcIds.length > 0) {
      properties = await AddModel.find({ ppcId: { $in: validPpcIds } });
    }

    // 5. Return data
    res.json({ success: true, followups, properties });
  } catch (err) {
    console.error('Error fetching followups:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


module.exports = router; 