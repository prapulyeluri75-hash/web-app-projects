const mongoose = require('mongoose');

const downloadLogSchema = new mongoose.Schema({
  certificateId: { type: String, required: true },
  ipAddress: { type: String },
  userAgent: { type: String },
  downloadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('DownloadLog', downloadLogSchema);
