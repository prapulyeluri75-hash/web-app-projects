const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  certificateId: { type: String, required: true, unique: true, uppercase: true, trim: true },
  studentName: { type: String, required: true, trim: true },
  domain: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  durationWeeks: { type: Number },
  grade: { type: String },
  uploadBatch: { type: String },
}, { timestamps: true });

certificateSchema.index({ studentName: 'text' });

module.exports = mongoose.model('Certificate', certificateSchema);
