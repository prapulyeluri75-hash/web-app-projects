const mongoose = require('mongoose');

const jobSeekerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  bio: { type: String, maxlength: 500 },
  skills: [{ type: String }],
  resumeUrl: { type: String },
  location: { type: String },
  phone: { type: String },
  headline: { type: String },
  linkedIn: { type: String },
  github: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('JobSeekerProfile', jobSeekerProfileSchema);
