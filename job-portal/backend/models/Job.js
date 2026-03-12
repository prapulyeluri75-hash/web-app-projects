const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Job title is required'], trim: true },
  description: { type: String, required: [true, 'Description is required'] },
  qualifications: { type: String },
  responsibilities: { type: String },
  location: { type: String, required: true },
  salaryMin: { type: Number },
  salaryMax: { type: Number },
  type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'], default: 'Full-time' },
  employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['open', 'closed', 'draft'], default: 'open' },
  category: { type: String },
  experience: { type: String },
  deadline: { type: Date },
}, { timestamps: true });

jobSchema.index({ title: 'text', description: 'text', location: 'text' });

module.exports = mongoose.model('Job', jobSchema);
