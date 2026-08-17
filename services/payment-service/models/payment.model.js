import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: Number,
    required: true,
  },
  stripePaymentIntentId: {
    type: String,
    required: true,
    unique: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'usd',
  },
  status: {
    type: String,
    enum: ['created', 'processing', 'succeeded', 'failed', 'cancelled', 'refunded'],
    default: 'created',
  },
  metadata: {
    type: Object,
  }
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
