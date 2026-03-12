const mongoose = require('mongoose');

const employerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  companyName: { type: String, required: true },
  industry: { type: String },
  website: { type: String },
  logoUrl: { type: String },
  description: { type: String, maxlength: 1000 },
  location: { type: String },
  phone: { type: String },
  email: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('EmployerProfile', employerProfileSchema);
