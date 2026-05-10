const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  role: { type: String, required: true },
  department: { type: String, enum: ['kitchen', 'service', 'management', 'housekeeping', 'security'], default: 'service' },
  salary: { type: Number, required: true },
  advanceAmount: { type: Number, default: 0 },
  joiningDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
  attendance: [{
    date: { type: Date },
    status: { type: String, enum: ['present', 'absent', 'half-day', 'leave'], default: 'present' },
    checkIn: { type: String },
    checkOut: { type: String },
  }],
  performance: { type: Number, default: 5, min: 1, max: 10 },
  avatar: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);
