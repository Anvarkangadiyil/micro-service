import Stripe from 'stripe';
import { STRIPE_SECRET_KEY } from '../config/env.js';
import Payment from '../models/payment.model.js';

const stripe = new Stripe(STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res) => {
  try {
    const { orderId, amount, userId } = req.body;

    if (!orderId || !amount) {
      return res.status(400).json({ success: false, message: 'orderId and amount are required' });
    }

    const amountInCents = Math.round(amount * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'usd',
      metadata: { 
        orderId: String(orderId), 
        userId: userId ? String(userId) : undefined 
      }
    });

    const payment = new Payment({
      orderId,
      stripePaymentIntentId: paymentIntent.id,
      amount: amountInCents,
      currency: 'usd',
      status: 'created',
      metadata: { userId }
    });

    await payment.save();

    res.status(201).json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        orderId
      }
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const getPaymentByOrderId = async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId: Number(orderId) });

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found for this order' });
    }

    res.status(200).json({ success: true, data: payment });
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
