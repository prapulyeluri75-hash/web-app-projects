const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/authMiddleware');

// @route POST /api/applications — seeker applies
router.post('/', protect, authorize('seeker'), async (req, res) => {
  try {
    const { jobId, coverNote } = req.body;
    const existing = await Application.findOne({ jobId, seekerId: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already applied for this job' });

    const job = await Job.findById(jobId);
    if (!job || job.status !== 'open') return res.status(400).json({ message: 'Job is not available' });

    const application = await Application.create({
      jobId,
      seekerId: req.user._id,
      coverNote,
      resumeUrl: req.body.resumeUrl,
    });
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/applications/seeker — seeker's applications
router.get('/seeker', protect, authorize('seeker'), async (req, res) => {
  try {
    const applications = await Application.find({ seekerId: req.user._id })
      .populate('jobId', 'title location type salaryMin salaryMax')
      .sort({ appliedAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/applications/employer — employer views applicants for their jobs
router.get('/employer', protect, authorize('employer', 'admin'), async (req, res) => {
  try {
    const jobs = await Job.find({ employerId: req.user._id }).select('_id');
    const jobIds = jobs.map(j => j._id);
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate('seekerId', 'name email')
      .populate('jobId', 'title location')
      .sort({ appliedAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route PUT /api/applications/:id/status — employer updates status
router.put('/:id/status', protect, authorize('employer', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('seekerId', 'name email').populate('jobId', 'title');
    if (!application) return res.status(404).json({ message: 'Application not found' });
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
