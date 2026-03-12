const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');
const DownloadLog = require('../models/DownloadLog');

// @route GET /api/certificates/:id — student searches certificate
router.get('/:id', async (req, res) => {
  try {
    const certId = req.params.id.toUpperCase().trim();
    const cert = await Certificate.findOne({ certificateId: certId });
    if (!cert) return res.status(404).json({ message: 'Certificate not found. Please check the ID and try again.' });
    res.json(cert);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route POST /api/certificates/:id/log-download — log PDF download
router.post('/:id/log-download', async (req, res) => {
  try {
    const log = await DownloadLog.create({
      certificateId: req.params.id.toUpperCase(),
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
    });
    res.json({ logged: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
