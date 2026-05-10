const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  reservationNumber: { type: String, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: { type: String },
  tableNumber: { type: String, required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  guests: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
  reservationFee: { type: Number, default: 200 },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  specialRequests: { type: String, default: '' },
  occasion: { type: String, default: '' },
}, { timestamps: true });

reservationSchema.pre('save', async function(next) {
  if (!this.reservationNumber) {
    const count = await mongoose.model('Reservation').countDocuments();
    this.reservationNumber = `RES${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Reservation', reservationSchema);
