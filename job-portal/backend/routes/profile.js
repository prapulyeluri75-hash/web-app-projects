const express = require('express');
const router = express.Router();
const JobSeekerProfile = require('../models/JobSeekerProfile');
const EmployerProfile = require('../models/EmployerProfile');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// @route GET /api/profile/seeker
router.get('/seeker', protect, authorize('seeker'), async (req, res) => {
  try {
    let profile = await JobSeekerProfile.findOne({ userId: req.user._id });
    if (!profile) profile = await JobSeekerProfile.create({ userId: req.user._id });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route PUT /api/profile/seeker
router.put('/seeker', protect, authorize('seeker'), upload.single('resume'), async (req, res) => {
  try {
    const { bio, skills, location, phone, headline, linkedIn, github } = req.body;
    const updateData = { bio, location, phone, headline, linkedIn, github };
    if (skills) updateData.skills = typeof skills === 'string' ? skills.split(',').map(s => s.trim()) : skills;
    if (req.file) updateData.resumeUrl = `/uploads/${req.file.filename}`;

    const profile = await JobSeekerProfile.findOneAndUpdate(
      { userId: req.user._id },
      updateData,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/profile/employer
router.get('/employer', protect, authorize('employer'), async (req, res) => {
  try {
    let profile = await EmployerProfile.findOne({ userId: req.user._id });
    if (!profile) profile = { userId: req.user._id };
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route PUT /api/profile/employer
router.put('/employer', protect, authorize('employer'), async (req, res) => {
  try {
    const profile = await EmployerProfile.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route POST /api/profile/save-job/:jobId
router.post('/save-job/:jobId', protect, authorize('seeker'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const jobId = req.params.jobId;
    const idx = user.savedJobs.indexOf(jobId);
    if (idx > -1) {
      user.savedJobs.splice(idx, 1);
      await user.save();
      return res.json({ message: 'Job unsaved', savedJobs: user.savedJobs });
    }
    user.savedJobs.push(jobId);
    await user.save();
    res.json({ message: 'Job saved', savedJobs: user.savedJobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/profile/saved-jobs
router.get('/saved-jobs', protect, authorize('seeker'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedJobs');
    res.json(user.savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
